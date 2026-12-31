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
  createBulkTestSupplies,
  createInactiveSupplyWithHistory,
  createTestSupply,
  disconnectDatabase,
  findSupplyByName,
  getSupplyCount,
  getSupplyMovementCount,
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
  await page.getByRole("combobox", { name: "Categoría" }).click();
  await page.getByRole("option", { name: "Pegatinas" }).click();
  await expect(page.getByText(E2E_SUPPLY_IMAGE, { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Crear insumo", exact: true }).click();

  await expect(page.getByText("Insumo creado correctamente.")).toBeVisible();
  await expect
    .poll(async () => (await findSupplyByName(E2E_SUPPLY_NAME))?.image)
    .toBe(E2E_SUPPLY_IMAGE);
  await expect
    .poll(async () => (await findSupplyByName(E2E_SUPPLY_NAME))?.category)
    .toBe("STICKERS");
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

test("elimina un insumo sin movimientos", async ({ page }) => {
  await resetDatabase();
  await Promise.all([
    createAdminUser(E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD),
    createTestSupply(),
  ]);

  await page.goto("/login");
  await page.getByLabel("Correo electrónico").fill(E2E_ADMIN_EMAIL);
  await page.getByLabel("Contraseña").fill(E2E_ADMIN_PASSWORD);
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(page).toHaveURL("/admin");

  await page.goto("/admin/supplies");
  await page.getByRole("button", { name: "Eliminar Vial E2E" }).click();
  await expect(
    page.getByRole("heading", { name: "Eliminar insumo" })
  ).toBeVisible();
  await page.getByRole("button", { name: "Eliminar", exact: true }).click();

  await expect(page.getByText("Insumo eliminado correctamente.")).toBeVisible();
  await expect.poll(() => findSupplyByName("Vial E2E")).toBeNull();
});

test("elimina un insumo inactivo junto con su historial", async ({ page }) => {
  await resetDatabase();
  const [, supply] = await Promise.all([
    createAdminUser(E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD),
    createInactiveSupplyWithHistory(),
  ]);

  await page.goto("/login");
  await page.getByLabel("Correo electrónico").fill(E2E_ADMIN_EMAIL);
  await page.getByLabel("Contraseña").fill(E2E_ADMIN_PASSWORD);
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(page).toHaveURL("/admin");

  await page.goto("/admin/supplies");
  await page.getByRole("button", { name: "Eliminar Vial E2E" }).click();
  await expect(
    page.getByText(
      "todos sus movimientos también se eliminarán permanentemente."
    )
  ).toBeVisible();
  await page.getByRole("button", { name: "Eliminar", exact: true }).click();

  await expect(page.getByText("Insumo eliminado correctamente.")).toBeVisible();
  await expect.poll(() => findSupplyByName("Vial E2E")).toBeNull();
  await expect.poll(() => getSupplyMovementCount(supply.id)).toBe(0);
});

test("elimina un lote de insumos seleccionados", async ({ page }) => {
  await resetDatabase();
  await Promise.all([
    createAdminUser(E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD),
    createBulkTestSupplies(),
  ]);

  await page.goto("/login");
  await page.getByLabel("Correo electrónico").fill(E2E_ADMIN_EMAIL);
  await page.getByLabel("Contraseña").fill(E2E_ADMIN_PASSWORD);
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(page).toHaveURL("/admin");

  await page.goto("/admin/supplies");
  await expect(page.getByRole("columnheader", { name: "ID" })).toBeVisible();
  await page.getByRole("button", { name: "Estado", exact: true }).click();
  await page.getByRole("option", { name: "Inactivos" }).click();
  await expect(page.getByText("Vial lote B", { exact: true })).toBeVisible();
  await expect(page.getByText("Vial lote A", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Estado", exact: true }).click();
  await page.getByRole("option", { name: "Todos los estados" }).click();
  const firstCheckbox = page.getByRole("checkbox", {
    name: "Seleccionar Vial lote A",
  });
  const secondCheckbox = page.getByRole("checkbox", {
    name: "Seleccionar Vial lote B",
  });
  await firstCheckbox.locator("..").click();
  await expect(firstCheckbox).toBeChecked();
  await secondCheckbox.locator("..").click();
  await expect(secondCheckbox).toBeChecked();
  await page.getByRole("button", { name: "Eliminar selección (2)" }).click();
  await expect(
    page.getByText("2 insumos seleccionados", { exact: true })
  ).toBeVisible();
  await page.getByRole("button", { name: "Eliminar", exact: true }).click();

  await expect(
    page.getByText("Insumos eliminados correctamente.")
  ).toBeVisible();
  await expect.poll(() => getSupplyCount()).toBe(0);
});
