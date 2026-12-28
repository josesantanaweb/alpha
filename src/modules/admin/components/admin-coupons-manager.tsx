"use client";

import type { ReactElement } from "react";
import { deleteCoupon, deleteCoupons } from "@/lib/api/coupons";
import { formatDate } from "@/modules/shared/utils/format-date";
import { formatPrice } from "@/modules/shared/utils/format-price";
import { useAuth } from "@/modules/auth/store";
import { DiscountType, type CouponData } from "@/modules/coupons/types";
import { AdminCouponFormModal } from "./admin-coupon-form-modal";
import {
  AdminResourceManager,
  type AdminResourceColumn,
} from "./admin-resource-manager";

const columns: AdminResourceColumn<CouponData>[] = [
  {
    id: "code",
    header: "Código",
    searchValue: (coupon) => coupon.code,
    cell: (coupon) => (
      <span className="text-sm font-semibold text-white">{coupon.code}</span>
    ),
  },
  {
    id: "value",
    header: "Descuento",
    cell: (coupon) => (
      <span className="text-gold text-sm font-semibold">
        {coupon.type === DiscountType.PERCENTAGE
          ? `${coupon.value}%`
          : formatPrice(coupon.value, { locale: "es-ES", currency: "USD" })}
      </span>
    ),
  },
  {
    id: "uses",
    header: "Usos",
    cell: (coupon) => (
      <span className="text-body text-sm">
        {coupon.usedCount} / {coupon.maxUses ?? "∞"}
      </span>
    ),
  },
  {
    id: "expiresAt",
    header: "Expira",
    cell: (coupon) => (
      <span className="text-body text-sm">
        {coupon.expiresAt ? formatDate(coupon.expiresAt) : "Sin expiración"}
      </span>
    ),
  },
  {
    id: "status",
    header: "Estado",
    cell: (coupon) => (
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
          coupon.isActive
            ? "bg-success/10 text-success"
            : "bg-error/10 text-error"
        }`}
      >
        {coupon.isActive ? "Activo" : "Inactivo"}
      </span>
    ),
  },
];

const getCouponName = (coupon: CouponData) => coupon.code;

export const AdminCouponsManager = ({
  coupons,
}: {
  coupons: CouponData[];
}): ReactElement => {
  const token = useAuth((state) => state.token);

  return (
    <AdminResourceManager
      title="Cupones"
      singularLabel="cupón"
      pluralLabel="cupones"
      items={coupons}
      columns={columns}
      getItemName={getCouponName}
      deleteItem={(id) => deleteCoupon(id, token ?? undefined)}
      deleteItems={(ids) => deleteCoupons(ids, token ?? undefined)}
      renderForm={(props) => <AdminCouponFormModal {...props} />}
    />
  );
};
