"use client";

import { useState, type ReactElement } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Designer } from "@prisma/client";
import toast from "react-hot-toast";
import {
  deleteDesigner,
  deleteDesigners,
  updateDesigner,
} from "@/lib/api/designers";
import { Switch } from "@/modules/shared/components";
import { getDesignerImagePath } from "@/modules/designers/utils";
import { AdminDesignerFormModal } from "./admin-designer-form-modal";
import {
  AdminResourceManager,
  type AdminResourceColumn,
} from "./admin-resource-manager";

const baseColumns: AdminResourceColumn<Designer>[] = [
  {
    id: "name",
    header: "Diseñador",
    searchValue: (designer) => designer.name,
    cell: (designer) => (
      <div className="flex items-center gap-3">
        <div className="border-stroke bg-surface relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border">
          <Image
            src={designer.image || getDesignerImagePath(designer.name)}
            alt={designer.name}
            width={44}
            height={44}
            className="h-full w-full object-contain"
          />
        </div>
        <span className="text-sm font-semibold text-white">
          {designer.name}
        </span>
      </div>
    ),
  },
  {
    id: "slug",
    header: "Slug",
    searchValue: (designer) => designer.slug,
    cell: (designer) => (
      <span className="text-body text-sm">{designer.slug}</span>
    ),
  },
];

const getDesignerName = (designer: Designer) => designer.name;

const DesignerVisibilitySwitch = ({
  designer,
}: {
  designer: Designer;
}): ReactElement => {
  const router = useRouter();
  const [showInHome, setShowInHome] = useState(designer.showInHome);
  const [isPending, setIsPending] = useState(false);

  const handleChange = async (nextValue: boolean) => {
    setShowInHome(nextValue);
    setIsPending(true);

    try {
      const result = await updateDesigner(designer.id, {
        showInHome: nextValue,
      });

      if (!result.success) {
        setShowInHome(designer.showInHome);
        toast.error(
          result.message ??
            "No pudimos actualizar la visibilidad del diseñador."
        );
      } else {
        toast.success(
          `${designer.name} ${nextValue ? "se mostrará" : "se ocultará"} en el inicio.`
        );
        router.refresh();
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Switch
      aria-label={`Mostrar ${designer.name} en la página de inicio`}
      checked={showInHome}
      disabled={isPending}
      onChange={(event) => void handleChange(event.currentTarget.checked)}
    />
  );
};

export const AdminDesignersManager = ({
  designers,
}: {
  designers: Designer[];
}): ReactElement => {
  const columns: AdminResourceColumn<Designer>[] = [
    ...baseColumns,
    {
      id: "showInHome",
      header: "Visible en inicio",
      cell: (designer) => <DesignerVisibilitySwitch designer={designer} />,
    },
  ];

  return (
    <AdminResourceManager
      title="Diseñadores"
      singularLabel="diseñador"
      pluralLabel="diseñadores"
      items={designers}
      columns={columns}
      getItemName={getDesignerName}
      deleteItem={deleteDesigner}
      deleteItems={deleteDesigners}
      renderForm={(props) => <AdminDesignerFormModal {...props} />}
    />
  );
};
