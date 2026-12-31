import { expect, test } from "@playwright/test";
import {
  E2E_ADMIN_EMAIL,
  E2E_ADMIN_PASSWORD,
  E2E_BOTTLE_PRICE,
  E2E_DECANT_ML,
  E2E_DECANT_PRICE,
} from "./constants";
import {
  createAdminUser,
  createTestDecant,
  createTestPerfume,
  createTestSupply,
  disconnectDatabase,
  getCatalogPrices,
  resetDatabase,
} from "./database";

test.afterAll(async () => {
  await disconnectDatabase();
});

test("aplica precios calculados al frasco y al decant", async ({ page }) => {
  await resetDatabase();
  const [perfume] = await Promise.all([
    createTestPerfume(),
    createAdminUser(E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD),
    createTestSupply(),
  ]);
  const decant = await createTestDecant(perfume.id, E2E_DECANT_ML);

  await page.goto("/login");
  await page.getByLabel("Correo electrónico").fill(E2E_ADMIN_EMAIL);
  await page.getByLabel("Contraseña").fill(E2E_ADMIN_PASSWORD);
  await page
    .getByRole("button", { name: "Iniciar sesión", exact: true })
    .click();
  await expect(page).toHaveURL("/admin");

  await page.goto("/admin/pricing-calculator");
  await expect(
    page.getByRole("heading", { name: "Calculadora de Margen y Precios" })
  ).toBeVisible();
  await expect(page.getByText("Vial E2E", { exact: true })).toBeVisible();
  await expect(page.getByRole("img", { name: "Vial E2E" })).toBeVisible();

  await page.getByRole("button", { name: "Perfume del catálogo" }).click();
  await page.getByRole("option", { name: "Perfume E2E" }).click();
  await expect(page.getByLabel("Capacidad disponible (ml)")).toHaveValue("100");

  await page
    .getByLabel("Precio de venta", { exact: true })
    .fill(String(E2E_BOTTLE_PRICE));
  await page
    .getByLabel(`Precio de venta para ${E2E_DECANT_ML} ml`, { exact: true })
    .fill(String(E2E_DECANT_PRICE));
  await page.getByLabel("Aplicar al frasco").check();
  await page
    .getByLabel(`Aplicar precio de ${E2E_DECANT_ML} ml al catálogo`)
    .check();

  await page.getByRole("button", { name: "Aplicar al catálogo" }).click();
  await expect(
    page.getByRole("heading", { name: "Confirmar actualización de precios" })
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Aplicar precios", exact: true })
    .click();

  await expect(
    page.getByText("Precios actualizados correctamente.")
  ).toBeVisible();
  await expect
    .poll(() => getCatalogPrices(perfume.id, decant.id))
    .toEqual({ bottlePrice: E2E_BOTTLE_PRICE, decantPrice: E2E_DECANT_PRICE });
});
