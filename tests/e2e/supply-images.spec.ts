import { expect, test } from "@playwright/test";
import {
  E2E_ADMIN_EMAIL,
  E2E_ADMIN_PASSWORD,
  E2E_PURCHASE_QUANTITY,
  E2E_PURCHASE_TOTAL,
  E2E_PURCHASE_UNIT_COST,
  E2E_SUPPLY_IMAGE,
  E2E_SUPPLY_NAME,
} from "./constants";
import {
  createAdminUser,
  disconnectDatabase,
  findSupplyByName,
  getSupplyPurchase,
  resetDatabase,
} from "./database";

test.afterAll(async () => {
  await disconnectDatabase();
});

test("crea un insumo con imagen y calcula su compra por paquete", async ({
  page,
}) => {
  await resetDatabase();
  await createAdminUser(E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD);

  await page.goto("/login");
  await page.getByLabel("Correo electrónico").fill(E2E_ADMIN_EMAIL);
  await page.getByLabel("Contraseña").fill(E2E_ADMIN_PASSWORD);
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(page).toHaveURL("/admin");

  await page.goto("/admin/supplies");
  await page.getByRole("button", { name: "Agregar insumo" }).click();
  await page.getByLabel("Nombre", { exact: true }).fill(E2E_SUPPLY_NAME);
  await expect(page.getByText(E2E_SUPPLY_IMAGE, { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Crear insumo", exact: true }).click();

  await expect(page.getByText("Insumo creado correctamente.")).toBeVisible();
  await expect
    .poll(async () => (await findSupplyByName(E2E_SUPPLY_NAME))?.image)
    .toBe(E2E_SUPPLY_IMAGE);
  await expect(page.getByRole("img", { name: E2E_SUPPLY_NAME })).toBeVisible();

  await page
    .getByRole("button", { name: `Comprar ${E2E_SUPPLY_NAME}` })
    .click();
  await page
    .getByLabel("Cantidad comprada")
    .fill(String(E2E_PURCHASE_QUANTITY));
  await page
    .getByLabel("Costo total del paquete (USD)")
    .fill(String(E2E_PURCHASE_TOTAL));
  await expect(page.getByText("1,17 US$ por unidad")).toBeVisible();
  await page
    .getByRole("button", { name: "Registrar movimiento", exact: true })
    .click();

  await expect(
    page.getByText("Movimiento registrado correctamente.")
  ).toBeVisible();
  await expect
    .poll(() => getSupplyPurchase(E2E_SUPPLY_NAME))
    .toEqual({
      stock: E2E_PURCHASE_QUANTITY,
      unitCost: E2E_PURCHASE_UNIT_COST,
      purchaseTotal: E2E_PURCHASE_TOTAL,
      purchaseUnitCost: E2E_PURCHASE_UNIT_COST,
    });
});
