"use client";

import { useCallback, useMemo, useState, type ReactElement } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Gender, PerfumeType } from "@prisma/client";
import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Boxes, Mars, Plus, Tags, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  ADMIN_ALL_FILTER_VALUE,
  ADMIN_DEFAULT_PAGE_SIZE,
  ADMIN_PAGE_SIZE_OPTIONS,
  PERFUME_TYPE_LABELS,
} from "@/constants";
import { deletePerfumes, updatePerfume } from "@/lib/api/perfumes";
import {
  Button,
  Checkbox,
  SearchInput,
  Select,
  Switch,
  TablePagination,
  TableSummary,
  type SelectOption,
} from "@/modules/shared/components";
import { cn, formatPrice, getGenderLabel } from "@/modules/shared/utils";
import type {
  AdminNoteOption,
  AdminPerfumeDesignerOption,
  AdminPerfumeRow,
} from "@/modules/admin/types";
import { AdminDeletePerfumeModal } from "./admin-delete-perfume-modal";
import { AdminPerfumeFormModal } from "./admin-perfume-form-modal";
import { AdminResourceDeleteModal } from "./admin-resource-delete-modal";
import { AdminRowActions } from "./admin-row-actions";

export interface AdminPerfumesTableProps {
  perfumes: AdminPerfumeRow[];
  designers: AdminPerfumeDesignerOption[];
  notes: AdminNoteOption[];
}

type TypeFilter = PerfumeType | typeof ADMIN_ALL_FILTER_VALUE;
type GenderFilter = Gender | typeof ADMIN_ALL_FILTER_VALUE;

const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
});

const helper = createColumnHelper<typeof features, AdminPerfumeRow>();

const getHeaderPadding = (columnId: string): string => {
  if (columnId === "selection") return "w-11 px-4 py-2.5";
  return "px-3 py-2.5";
};

const getCellPadding = (columnId: string): string => {
  if (columnId === "selection") return "px-4 py-3";
  if (columnId === "actions") return "px-4 py-3";
  return "px-3 py-3";
};

const createColumns = (
  onEdit: (perfume: AdminPerfumeRow) => void,
  onDelete: (perfume: AdminPerfumeRow) => void,
  onPublicationChange: (
    perfume: AdminPerfumeRow,
    input: HTMLInputElement
  ) => void,
  pendingPublicationId: string | null
) =>
  helper.columns([
    helper.display({
      id: "selection",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() &&
            !table.getIsAllPageRowsSelected()
          }
          onChange={table.getToggleAllPageRowsSelectedHandler()}
          aria-label="Seleccionar todos los perfumes"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
          aria-label={`Seleccionar ${row.original.name}`}
        />
      ),
    }),
    helper.accessor("id", {
      header: "ID Perfume",
      cell: ({ getValue }) => (
        <span className="text-sm text-white">
          #{getValue().slice(0, 8).toUpperCase()}
        </span>
      ),
    }),
    helper.accessor("name", {
      header: "Perfume",
      cell: ({ row }) => {
        const { image, name, designer } = row.original;

        return (
          <div className="flex items-center gap-3">
            <div className="border-stroke bg-surface relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border">
              {image ? (
                <Image
                  src={image}
                  alt={name}
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              ) : (
                <Boxes size={18} className="text-body" aria-hidden="true" />
              )}
            </div>
            <div className="flex min-w-0 flex-col">
              <p className="max-w-48 truncate text-sm font-semibold text-white">
                {name}
              </p>
              <p className="text-body max-w-48 truncate text-xs">{designer}</p>
            </div>
          </div>
        );
      },
    }),
    helper.accessor("designer", {
      header: "Diseñador",
      cell: ({ getValue }) => (
        <span className="text-sm font-semibold text-white">{getValue()}</span>
      ),
    }),
    helper.accessor("type", {
      header: "Tipo",
      cell: ({ getValue }) => (
        <span className="border-stroke bg-surface inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white">
          {PERFUME_TYPE_LABELS[getValue()]}
        </span>
      ),
    }),
    helper.accessor("gender", {
      header: "Género",
      cell: ({ getValue }) => (
        <span className="text-sm whitespace-nowrap text-white">
          {getGenderLabel(getValue())}
        </span>
      ),
    }),
    helper.accessor("price", {
      header: "Precio",
      cell: ({ getValue }) => (
        <span className="text-sm font-semibold whitespace-nowrap text-white">
          {formatPrice(getValue())}
        </span>
      ),
    }),
    helper.accessor("stock", {
      header: "Inventario",
      cell: ({ getValue }) => {
        const stock = getValue();

        return (
          <span
            className={cn(
              "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
              stock > 0
                ? "bg-emerald-400/10 text-emerald-400"
                : "bg-error/10 text-error"
            )}
          >
            {stock > 0
              ? `${stock} ${stock === 1 ? "unidad" : "unidades"}`
              : "Agotado"}
          </span>
        );
      },
    }),
    helper.accessor("isPublished", {
      header: "Publicado",
      cell: ({ row }) => (
        <Switch
          aria-label={`Publicar ${row.original.name} en la tienda`}
          defaultChecked={row.original.isPublished}
          disabled={pendingPublicationId === row.original.id}
          onChange={(event) =>
            onPublicationChange(row.original, event.currentTarget)
          }
        />
      ),
    }),
    helper.display({
      id: "actions",
      header: "Acción",
      cell: ({ row }) => (
        <AdminRowActions
          item={row.original}
          ariaLabel={`Opciones de ${row.original.name}`}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ),
    }),
  ]);

export const AdminPerfumesTable = ({
  perfumes,
  designers,
  notes,
}: AdminPerfumesTableProps): ReactElement => {
  const router = useRouter();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingPerfume, setEditingPerfume] = useState<AdminPerfumeRow | null>(
    null
  );
  const [deletingPerfume, setDeletingPerfume] =
    useState<AdminPerfumeRow | null>(null);
  const [rowSelection, setRowSelection] = useState<Record<string, true>>({});
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);
  const [pendingPublicationId, setPendingPublicationId] = useState<
    string | null
  >(null);

  const handlePublicationChange = useCallback(async (
    perfume: AdminPerfumeRow,
    input: HTMLInputElement
  ) => {
    const isPublished = input.checked;
    setPendingPublicationId(perfume.id);
    const result = await updatePerfume(perfume.id, { isPublished });

    if (!result.success) {
      input.checked = perfume.isPublished;
      toast.error(
        result.message ?? "No pudimos actualizar la publicación del perfume."
      );
    } else {
      toast.success(
        `${perfume.name} ${isPublished ? "se publicó" : "se despublicó"} correctamente.`
      );
      router.refresh();
    }

    setPendingPublicationId(null);
  }, [router]);

  const columns = useMemo(
    () =>
      createColumns(
        (perfume) => {
          setEditingPerfume(perfume);
        },
        (perfume) => {
          setDeletingPerfume(perfume);
        },
        (perfume, input) => {
          void handlePublicationChange(perfume, input);
        },
        pendingPublicationId
      ),
    [handlePublicationChange, pendingPublicationId]
  );
  const [typeFilter, setTypeFilter] = useState<TypeFilter>(
    ADMIN_ALL_FILTER_VALUE
  );
  const [genderFilter, setGenderFilter] = useState<GenderFilter>(
    ADMIN_ALL_FILTER_VALUE
  );
  const [searchValue, setSearchValue] = useState("");
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: ADMIN_DEFAULT_PAGE_SIZE,
  });

  const typeOptions = useMemo<SelectOption<TypeFilter>[]>(
    () => [
      { value: ADMIN_ALL_FILTER_VALUE, label: "Todos los tipos" },
      ...Array.from(new Set(perfumes.map((perfume) => perfume.type))).map(
        (type) => ({ value: type, label: PERFUME_TYPE_LABELS[type] })
      ),
    ],
    [perfumes]
  );

  const genderOptions = useMemo<SelectOption<GenderFilter>[]>(
    () => [
      { value: ADMIN_ALL_FILTER_VALUE, label: "Todos los géneros" },
      ...Array.from(new Set(perfumes.map((perfume) => perfume.gender))).map(
        (gender) => ({ value: gender, label: getGenderLabel(gender) })
      ),
    ],
    [perfumes]
  );

  const filteredPerfumes = useMemo(() => {
    let result = perfumes;

    if (typeFilter !== ADMIN_ALL_FILTER_VALUE) {
      result = result.filter((perfume) => perfume.type === typeFilter);
    }

    if (genderFilter !== ADMIN_ALL_FILTER_VALUE) {
      result = result.filter((perfume) => perfume.gender === genderFilter);
    }

    return result;
  }, [perfumes, typeFilter, genderFilter]);

  const resetPage = () => {
    setPagination((current) =>
      current.pageIndex === 0 ? current : { ...current, pageIndex: 0 }
    );
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    resetPage();
  };

  const handleTypeChange = (value: TypeFilter) => {
    setTypeFilter(value);
    resetPage();
  };

  const handleGenderChange = (value: GenderFilter) => {
    setGenderFilter(value);
    resetPage();
  };

  const table = useTable({
    features,
    columns,
    data: filteredPerfumes,
    getRowId: (perfume) => perfume.id,
    globalFilterFn: "includesString",
    getColumnCanGlobalFilter: (column) =>
      column.id === "name" || column.id === "designer",
    state: {
      globalFilter: searchValue,
      pagination,
      rowSelection,
    },
    onGlobalFilterChange: setSearchValue,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
  });

  const selectedPerfumeIds = Object.keys(rowSelection).filter(
    (id) => rowSelection[id]
  );
  const selectedCount = selectedPerfumeIds.length;
  const { pageIndex } = table.state.pagination;
  const totalRows = table.getRowCount();
  const pageCount = table.getPageCount();
  const pageRows = table.getPaginatedRowModel().rows;
  const startRow = totalRows === 0 ? 0 : pageIndex * pagination.pageSize + 1;
  const endRow = Math.min(
    pageIndex * pagination.pageSize + pageRows.length,
    totalRows
  );

  const handleSaved = () => {
    setIsCreateOpen(false);
    setEditingPerfume(null);
    toast.success(
      editingPerfume
        ? "Perfume actualizado correctamente."
        : "Perfume creado correctamente."
    );
    router.refresh();
  };

  const handleDeleted = () => {
    setDeletingPerfume(null);
    setRowSelection({});
    toast.success("Perfume eliminado correctamente.");
    router.refresh();
  };

  const handleBulkDeleted = () => {
    setIsBulkDeleteOpen(false);
    setRowSelection({});
    toast.success(
      `Se ${selectedCount === 1 ? "eliminó" : "eliminaron"} ${selectedCount} ${
        selectedCount === 1 ? "perfume" : "perfumes"
      } correctamente.`
    );
    router.refresh();
  };

  return (
    <>
      <section className="flex min-h-full flex-col gap-10">
        <div className="flex flex-col">
          <h1 className="text-lg font-semibold text-white">Perfumes</h1>
          <p className="text-body text-sm">
            AURA <span className="mx-1">/</span> Lista de perfumes
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <SearchInput
                placeholder="Buscar perfumes..."
                value={searchValue}
                onValueChange={handleSearchChange}
                onSearch={() => {}}
                className="w-full lg:w-56"
                inputSize="sm"
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <p className="text-body shrink-0 text-sm">Filtrar por:</p>
                <Select
                  options={typeOptions}
                  value={typeFilter}
                  onChange={handleTypeChange}
                  label="Tipo"
                  leftIcon={Tags}
                  className="w-full sm:w-44"
                />
                <Select
                  options={genderOptions}
                  value={genderFilter}
                  onChange={handleGenderChange}
                  label="Género"
                  leftIcon={Mars}
                  className="w-full sm:w-44"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {selectedCount > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-error/10 text-error hover:bg-error/20 w-fit normal-case"
                  onClick={() => setIsBulkDeleteOpen(true)}
                >
                  <Trash2 size={16} />
                  Eliminar selección ({selectedCount})
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                className="w-fit capitalize"
                onClick={() => setIsCreateOpen(true)}
              >
                <Plus size={16} />
                Agregar perfume
              </Button>
            </div>
          </div>

          <div className="border-stroke w-full overflow-x-auto rounded-sm border">
            <table className="w-full min-w-250 text-left">
              <thead>
                {table.getHeaderGroups().map((group) => (
                  <tr
                    key={group.id}
                    className="border-stroke bg-surface border-b text-sm font-medium text-white"
                  >
                    {group.headers.map((header) => (
                      <th
                        key={header.id}
                        className={getHeaderPadding(header.column.id)}
                      >
                        {header.isPlaceholder ? null : (
                          <table.FlexRender header={header} />
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {pageRows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-stroke border-b last:border-0 hover:bg-white/3"
                  >
                    {row.getAllCells().map((cell) => (
                      <td
                        key={cell.id}
                        className={getCellPadding(cell.column.id)}
                      >
                        <table.FlexRender cell={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
                {pageRows.length === 0 && (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="text-body px-4 py-12 text-center text-sm"
                    >
                      No se encontraron perfumes.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <TableSummary
                totalRows={totalRows}
                startRow={startRow}
                endRow={endRow}
                label="perfumes"
              />
              <Select
                options={ADMIN_PAGE_SIZE_OPTIONS}
                value={String(pagination.pageSize)}
                onChange={(value) =>
                  setPagination({ pageIndex: 0, pageSize: Number(value) })
                }
                label="Por página"
                className="w-28"
              />
            </div>
            <TablePagination
              pageCount={pageCount}
              pageIndex={pageIndex}
              pageOptions={table.getPageOptions()}
              canPreviousPage={table.getCanPreviousPage()}
              canNextPage={table.getCanNextPage()}
              onPrevious={() => table.previousPage()}
              onNext={() => table.nextPage()}
              onPageChange={(page) => table.setPageIndex(page)}
            />
          </div>
        </div>
      </section>
      {(isCreateOpen || editingPerfume) && (
        <AdminPerfumeFormModal
          designers={designers}
          notes={notes}
          perfume={editingPerfume ?? undefined}
          onClose={() => {
            setIsCreateOpen(false);
            setEditingPerfume(null);
          }}
          onSaved={handleSaved}
        />
      )}
      {deletingPerfume && (
        <AdminDeletePerfumeModal
          perfume={deletingPerfume}
          onClose={() => setDeletingPerfume(null)}
          onDeleted={handleDeleted}
        />
      )}
      {isBulkDeleteOpen && (
        <AdminResourceDeleteModal
          name={`${selectedCount} ${
            selectedCount === 1 ? "perfume" : "perfumes"
          }`}
          resourceLabel={selectedCount === 1 ? "perfume" : "perfumes"}
          onClose={() => setIsBulkDeleteOpen(false)}
          onDeleted={handleBulkDeleted}
          deleteItem={() => deletePerfumes(selectedPerfumeIds)}
        />
      )}
    </>
  );
};
