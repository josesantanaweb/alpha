import { expect, test } from "@playwright/test";
import { E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD } from "./constants";
import {
  createAdminUser,
  disconnectDatabase,
  findPerfumeByName,
  getPurchaseOrderBySupplier,
  resetDatabase,
} from "./database";

const supplierName = "Proveedor E2E";
const perfumeName = "Asad Elixir E2E";
const unknownId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";

test.afterAll(async () => {
  await disconnectDatabase();
});

test("requiere un administrador en todos los endpoints de compras", async ({
  request,
}) => {
  const responses = await Promise.all([
    request.get("/api/procurement"),
    request.post("/api/procurement", { data: {} }),
    request.delete("/api/procurement", { data: { ids: [unknownId] } }),
    request.get(`/api/procurement/${unknownId}`),
    request.put(`/api/procurement/${unknownId}`, { data: {} }),
    request.delete(`/api/procurement/${unknownId}`),
    request.post(`/api/procurement/${unknownId}/status`, { data: {} }),
    request.post(`/api/procurement/${unknownId}/receive`, { data: {} }),
    request.post(`/api/procurement/${unknownId}/catalog`, { data: {} }),
  ]);

  responses.forEach((response) => expect(response.status()).toBe(401));
});

test("elimina ideas seleccionadas por lote", async ({ page }) => {
  await resetDatabase();
  await createAdminUser(E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD);

  await page.goto("/login");
  await page.getByLabel("Correo electrónico").fill(E2E_ADMIN_EMAIL);
  await page.getByLabel("Contraseña").fill(E2E_ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Iniciar sesión", exact: true }).click();
  await expect(page).toHaveURL("/admin");
  await page.goto("/admin/procurement");

  for (const name of ["Idea lote A", "Idea lote B"]) {
    await page.getByRole("button", { name: "Nueva compra" }).click();
    await page.getByLabel("Proveedor o tienda").fill(name);
    await page
      .getByLabel("Nombre del perfume", { exact: true })
      .fill("Perfume libre");
    await page.getByRole("button", { name: "Crear compra", exact: true }).click();
    await expect(page.getByText("Compra creada correctamente.").last()).toBeVisible();
    await expect(
      page.getByRole("button", { name: `Eliminar compra ${name}` })
    ).toBeVisible();
  }

  await page.getByLabel("Seleccionar compra Idea lote A").locator("..").click();
  await page.getByLabel("Seleccionar compra Idea lote B").locator("..").click();
  await page.getByRole("button", { name: "Eliminar selección (2)" }).click();
  await page.getByRole("button", { name: "Eliminar", exact: true }).click();

  await expect(page.getByText("Compras eliminadas correctamente.")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Eliminar compra Idea lote A" })
  ).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Eliminar compra Idea lote B" })
  ).toHaveCount(0);
  expect(await getPurchaseOrderBySupplier("Idea lote A")).toBeNull();
  expect(await getPurchaseOrderBySupplier("Idea lote B")).toBeNull();
});

test("recibe un perfume pendiente y lo incorpora al catálogo", async ({ page }) => {
  await resetDatabase();
  await createAdminUser(E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD);

  await page.goto("/login");
  await page.getByLabel("Correo electrónico").fill(E2E_ADMIN_EMAIL);
  await page.getByLabel("Contraseña").fill(E2E_ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Iniciar sesión", exact: true }).click();
  await expect(page).toHaveURL("/admin");

  await page.goto("/admin/procurement");
  await expect(page.getByRole("heading", { name: "Compras" })).toBeVisible();
  await page.getByRole("button", { name: "Nueva compra" }).click();
  await page.getByLabel("Proveedor o tienda").fill(supplierName);
  await page.getByLabel("Nombre del perfume", { exact: true }).fill(perfumeName);
  await page
    .getByLabel("Enlace del perfume", { exact: true })
    .fill("https://example.com/asad-elixir-e2e");
  await page.getByLabel("Costo unitario estimado", { exact: true }).fill("10");
  await page.getByRole("button", { name: "Crear compra", exact: true }).click();
  await expect(page.getByText("Compra creada correctamente.")).toBeVisible();
  await expect(
    page.getByRole("link", { name: `Abrir página de ${perfumeName}` })
  ).toHaveAttribute("href", "https://example.com/asad-elixir-e2e");

  await page.getByRole("button", { name: `Marcar ${supplierName} como pedida` }).click();
  await page.getByRole("tab", { name: "Por llegar" }).click();
  await page.getByRole("button", { name: `Marcar ${supplierName} en tránsito` }).click();
  await page.getByRole("button", { name: `Recibir ${supplierName}` }).click();
  await page.getByLabel(`Cantidad recibida de ${perfumeName}`).fill("1");
  await page.getByLabel(`Costo total de ${perfumeName}`).fill("10");
  await page.getByRole("button", { name: "Registrar recepción" }).click();
  await expect(page.getByText("Recepción registrada correctamente.").last()).toBeVisible();

  await expect
    .poll(async () => (await getPurchaseOrderBySupplier(supplierName))?.status)
    .toBe("RECEIVED");
  expect(await findPerfumeByName(perfumeName)).toBeNull();

  await page.getByRole("tab", { name: "Historial" }).click();
  await expect(page.getByText("Pendiente de catalogar", { exact: true })).toBeVisible();

  await page
    .getByRole("button", { name: `Añadir ${perfumeName} al catálogo` })
    .click();
  await expect(page.getByRole("dialog", { name: "Añadir al catálogo" })).toBeVisible();
  await expect(page.getByLabel("Nombre", { exact: true })).toHaveValue(perfumeName);
  await expect(page.getByLabel("Stock", { exact: true })).toHaveValue("1");
  await expect(page.locator('input[name="image"]')).toHaveValue(
    "/images/perfumes/asad-elixir-e2e.webp"
  );
  await page.getByLabel("Nuevo diseñador (opcional)").fill("Lattafa E2E");
  await page.getByRole("button", { name: "Crear", exact: true }).click();
  await expect(page.getByText("Diseñador creado. Selecciónalo en la lista.")).toBeVisible();
  await page.getByRole("combobox", { name: "Diseñador" }).click();
  await page.getByRole("option", { name: "Lattafa E2E" }).click();
  await page.getByLabel("Precio", { exact: true }).fill("100");
  await page.getByRole("button", { name: "Añadir al catálogo", exact: true }).click();
  await expect(page.getByText("Perfume añadido al catálogo correctamente.")).toBeVisible();
  await expect(page.getByText("En catálogo", { exact: true })).toBeVisible();

  const perfume = await findPerfumeByName(perfumeName);
  expect(perfume?.stock).toBe(1);
  const order = await getPurchaseOrderBySupplier(supplierName);
  expect(order?.status).toBe("RECEIVED");
  expect(order?.items).toHaveLength(1);
  expect(order?.items[0]).toMatchObject({
    name: perfumeName,
    perfumeId: perfume?.id,
    quantity: 1,
    receivedQuantity: 1,
    actualUnitCost: 10,
  });

  await page.goto("/admin/perfumes");
  await expect(page.getByText(perfumeName, { exact: true })).toBeVisible();
});
