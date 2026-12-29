"use client";

import {
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { ADMIN_DEFAULT_PAGE_SIZE, ADMIN_PAGE_SIZE_OPTIONS } from "@/constants";
import {
  Button,
  Checkbox,
  SearchInput,
  Select,
  TablePagination,
  TableSummary,
} from "@/modules/shared/components";
import type { ApiResult } from "@/modules/shared/types";
import { AdminResourceDeleteModal } from "./admin-resource-delete-modal";
import { AdminRowActions } from "./admin-row-actions";

export interface AdminResourceColumn<T> {
  id: string;
  header: string;
  cell: (item: T) => ReactNode;
  searchValue?: (item: T) => string;
}

export interface AdminResourceFormProps<T> {
  item: T | null;
  onClose: () => void;
  onSaved: () => void;
}

interface AdminResourceManagerProps<T extends { id: string }> {
  title: string;
  singularLabel: string;
  pluralLabel: string;
  feminine?: boolean;
  items: T[];
  columns: AdminResourceColumn<T>[];
  getItemName: (item: T) => string;
  renderForm: (props: AdminResourceFormProps<T>) => ReactElement;
  deleteItem: (id: string) => Promise<ApiResult<null>>;
  deleteItems: (ids: string[]) => Promise<ApiResult<null>>;
}

export function AdminResourceManager<T extends { id: string }>({
  title,
  singularLabel,
  pluralLabel,
  feminine = false,
  items,
  columns,
  getItemName,
  renderForm,
  deleteItem,
  deleteItems,
}: AdminResourceManagerProps<T>): ReactElement {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(ADMIN_DEFAULT_PAGE_SIZE);
  const [isCreating, setIsCreating] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const [deletingItem, setDeletingItem] = useState<T | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);
  const capitalizedLabel =
    singularLabel.charAt(0).toUpperCase() + singularLabel.slice(1);

  const filteredItems = useMemo(() => {
    const search = searchValue.trim().toLocaleLowerCase("es");
    if (!search) return items;

    return items.filter((item) => {
      const values = [
        item.id,
        getItemName(item),
        ...columns.flatMap((column) =>
          column.searchValue ? [column.searchValue(item)] : []
        ),
      ];
      return values.some((value) =>
        value.toLocaleLowerCase("es").includes(search)
      );
    });
  }, [columns, getItemName, items, searchValue]);

  const totalRows = filteredItems.length;
  const pageCount = Math.ceil(totalRows / pageSize);
  const currentPage = Math.min(pageIndex, Math.max(pageCount - 1, 0));
  const startRow = totalRows === 0 ? 0 : currentPage * pageSize + 1;
  const endRow = Math.min((currentPage + 1) * pageSize, totalRows);
  const pageItems = filteredItems.slice(
    currentPage * pageSize,
    currentPage * pageSize + pageSize
  );
  const selectedCount = selectedIds.size;
  const allPageSelected =
    pageItems.length > 0 && pageItems.every((item) => selectedIds.has(item.id));
  const somePageSelected = pageItems.some((item) => selectedIds.has(item.id));
  const pageOptions = Array.from({ length: pageCount }, (_, index) => index);
  const formItem = isCreating ? null : editingItem;

  const closeForm = () => {
    setIsCreating(false);
    setEditingItem(null);
  };

  const handleSaved = () => {
    const suffix = feminine ? "a" : "o";
    toast.success(
      editingItem
        ? `${capitalizedLabel} actualizad${suffix} correctamente.`
        : `${capitalizedLabel} cread${suffix} correctamente.`
    );
    closeForm();
    router.refresh();
  };

  const handleDeleted = () => {
    const deletedId = deletingItem?.id;
    setDeletingItem(null);
    if (deletedId) {
      setSelectedIds((current) => {
        const next = new Set(current);
        next.delete(deletedId);
        return next;
      });
    }
    toast.success(
      `${capitalizedLabel} eliminad${feminine ? "a" : "o"} correctamente.`
    );
    router.refresh();
  };

  const handleBulkDeleted = () => {
    setIsBulkDeleteOpen(false);
    setSelectedIds(new Set());
    toast.success(
      `Se ${selectedCount === 1 ? "eliminó" : "eliminaron"} ${selectedCount} ${
        selectedCount === 1 ? singularLabel : pluralLabel
      } correctamente.`
    );
    router.refresh();
  };

  const toggleItemSelection = (id: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const togglePageSelection = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      pageItems.forEach((item) => {
        if (allPageSelected) next.delete(item.id);
        else next.add(item.id);
      });
      return next;
    });
  };

  return (
    <>
      <section className="flex min-h-full flex-col gap-10">
        <div className="flex flex-col">
          <h1 className="text-lg font-semibold text-white">{title}</h1>
          <p className="text-body text-sm">
            AURA <span className="mx-1">/</span> {title}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput
              placeholder={`Buscar ${pluralLabel}...`}
              value={searchValue}
              onValueChange={(value) => {
                setSearchValue(value);
                setPageIndex(0);
              }}
              onSearch={() => {}}
              className="w-full sm:w-64"
              inputSize="sm"
            />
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
                onClick={() => {
                  setEditingItem(null);
                  setIsCreating(true);
                }}
              >
                <Plus size={16} />
                Agregar {singularLabel}
              </Button>
            </div>
          </div>

          <div className="border-stroke w-full overflow-x-auto rounded-sm border">
            <table className="w-full min-w-175 text-left">
              <thead>
                <tr className="border-stroke bg-surface border-b text-sm font-medium text-white">
                  <th className="w-11 px-4 py-2.5">
                    <Checkbox
                      checked={allPageSelected}
                      indeterminate={somePageSelected && !allPageSelected}
                      onChange={togglePageSelection}
                      aria-label={`Seleccionar ${pluralLabel} de esta página`}
                    />
                  </th>
                  <th className="px-4 py-2.5">ID</th>
                  {columns.map((column) => (
                    <th key={column.id} className="px-4 py-2.5">
                      {column.header}
                    </th>
                  ))}
                  <th className="px-4 py-2.5 text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((item) => (
                  <tr
                    key={item.id}
                    className="border-stroke border-b last:border-0 hover:bg-white/3"
                  >
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selectedIds.has(item.id)}
                        onChange={() => toggleItemSelection(item.id)}
                        aria-label={`Seleccionar ${getItemName(item)}`}
                      />
                    </td>
                    <td className="text-body px-4 py-3 text-sm">
                      #{item.id.slice(0, 8).toUpperCase()}
                    </td>
                    {columns.map((column) => (
                      <td key={column.id} className="px-4 py-3">
                        {column.cell(item)}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <AdminRowActions
                          item={item}
                          ariaLabel={`Opciones de ${getItemName(item)}`}
                          onEdit={(selected) => {
                            setIsCreating(false);
                            setEditingItem(selected);
                          }}
                          onDelete={(selected) => {
                            setDeletingItem(selected);
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
                {pageItems.length === 0 && (
                  <tr>
                    <td
                      colSpan={columns.length + 3}
                      className="text-body px-4 py-12 text-center text-sm"
                    >
                      No se encontraron {pluralLabel}.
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
                label={pluralLabel}
              />
              <Select
                options={ADMIN_PAGE_SIZE_OPTIONS}
                value={String(pageSize)}
                onChange={(value) => {
                  setPageSize(Number(value));
                  setPageIndex(0);
                }}
                label="Por página"
                className="w-28"
              />
            </div>
            <TablePagination
              pageCount={pageCount}
              pageIndex={currentPage}
              pageOptions={pageOptions}
              canPreviousPage={currentPage > 0}
              canNextPage={currentPage < pageCount - 1}
              onPrevious={() => setPageIndex(Math.max(currentPage - 1, 0))}
              onNext={() =>
                setPageIndex(Math.min(currentPage + 1, pageCount - 1))
              }
              onPageChange={setPageIndex}
            />
          </div>
        </div>
      </section>

      {(isCreating || editingItem) &&
        renderForm({
          item: formItem,
          onClose: closeForm,
          onSaved: handleSaved,
        })}
      {deletingItem && (
        <AdminResourceDeleteModal
          name={getItemName(deletingItem)}
          resourceLabel={singularLabel}
          onClose={() => setDeletingItem(null)}
          onDeleted={handleDeleted}
          deleteItem={() => deleteItem(deletingItem.id)}
        />
      )}
      {isBulkDeleteOpen && (
        <AdminResourceDeleteModal
          name={`${selectedCount} ${
            selectedCount === 1 ? singularLabel : pluralLabel
          }`}
          resourceLabel={selectedCount === 1 ? singularLabel : pluralLabel}
          onClose={() => setIsBulkDeleteOpen(false)}
          onDeleted={handleBulkDeleted}
          deleteItem={() => deleteItems(Array.from(selectedIds))}
        />
      )}
    </>
  );
}
