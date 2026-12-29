import { expect, test } from "@playwright/test";

test("sirve la landing estática con un DOM, imágenes adaptables y enlaces válidos", async ({ page, viewport }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  const imageRequests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/media/portada-")) imageRequests.push(request.url());
  });
  await page.goto("/");
  await expect(page).toHaveTitle(/Red en Sitio.*Starlink/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es-SV");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("meta[name=description]")).toHaveCount(1);
  const checks = await page.evaluate(async () => {
    await document.fonts.ready;
    const ids = [...document.querySelectorAll("[id]")].map((node) => node.id);
    return {
      unique: new Set(ids).size === ids.length,
      anchors: [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].every((a) => ids.includes(a.hash.slice(1))),
      overflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
  expect(checks).toEqual({ unique: true, anchors: true, overflow: false });

  await expect(page.locator("#precios article strong")).toHaveText([
    "Consultar por dirección", "Consultar por dirección", "US$55", "US$105",
  ]);
  await expect(page.locator("#precios time")).toHaveAttribute("datetime", "2026-12-24");
  await expect(page.locator("#proceso")).toContainText("Te pasamos la propuesta y los compramos después de que la aprobés.");

  await expect(page.locator("#inicio")).toContainText("Instalación base US$200");
  await expect(page.locator("#inicio")).toContainText("Incluye mano de obra y materiales básicos.");
  await expect(page.locator("#acabado").getByRole("heading", { level: 2 })).toHaveText("Cables ocultos o protegidos en tubería");
  await expect(page.locator("#inicio").getByRole("link", { name: "Empezar cotización" })).toHaveAttribute("href", "#cotizar");
  await expect(page.locator("#inicio .actions + p")).toHaveText("En la inspección definimos qué materiales hacen falta. Te pasamos la propuesta y los compramos después de que la aprobés.");
  await expect(page.locator("#precios")).toContainText("gestionás la mensualidad directamente con Starlink");
  const smartHomeContact = page.locator("#ayuda-smart").getByRole("link", { name: "Consultar Smart Home por WhatsApp" });
  const smartHomeURL = new URL((await smartHomeContact.getAttribute("href"))!);
  expect(smartHomeURL.origin + smartHomeURL.pathname).toBe("https://wa.me/50378590168");
  expect(smartHomeURL.searchParams.get("text")).toBe("Hola, me interesa la asesoría Smart Home. Quisiera automatizar:");

  const cover = page.locator("#inicio img");
  await cover.evaluate((img: HTMLImageElement) => img.decode());
  expect(imageRequests).toHaveLength(1);
  expect(imageRequests[0]).toContain(viewport!.width < 1024 ? "portada-movil-" : "portada-escritorio-");
  for (const image of await page.locator("main img[loading=lazy]").all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img: HTMLImageElement) => img.decode());
    await expect(image).toHaveAttribute("alt");
  }
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  await expect(page.locator("#pie .contact a")).toHaveCount(1);
  await expect(page.locator('#pie a[href^="https://wa.me/"]')).toHaveAttribute("href", "https://wa.me/50378590168");
  expect(errors).toEqual([]);
});

test("navega por teclado, anclas, FAQ y el historial sin cerrar otras respuestas", async ({ page, viewport }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Ir al contenido" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const menu = page.getByRole("button", { name: "Abrir menú" });
  if (viewport!.width < 1024) {
    await menu.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.tap();
  }
  await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Cotizar", exact: true }).click();
  await expect(page).toHaveURL(/#cotizar$/);
  await expect(page.locator("#cotizar")).toBeFocused();
  if (viewport!.width < 1024) {
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await menu.tap();
  }
  await page.getByRole("link", { name: "Cobertura", exact: true }).click();
  await expect(page).toHaveURL(/#cobertura$/);
  const details = page.locator("#preguntas details");
  await expect(details.first()).toHaveAttribute("open", "");
  await expect(details.first()).toContainText("Visita técnica y desplazamiento: Consultar según ubicación.");
  await details.nth(1).locator("summary").focus();
  await page.keyboard.press("Space");
  await expect(page.locator("#preguntas details[open]")).toHaveCount(2);
  await expect(details.nth(1)).toContainText("Si te falta el kit, lo compramos por vos.");
  await details.nth(2).locator("summary").click();
  await expect(details.nth(2)).toContainText("Te pasamos la propuesta y los compramos después de que la aprobés.");
  await page.locator("#cierre").getByRole("link", { name: "Empezar cotización" }).click();
  await expect(page).toHaveURL(/#cotizar$/);
  await page.goBack();
  await expect(page).toHaveURL(/#cobertura$/);
  await expect(details.first()).toHaveAttribute("open", "");
  await expect(details.first()).toContainText("Visita técnica y desplazamiento: Consultar según ubicación.");
});

test("recorre departamentos y conserva la cotización al editar o copiar", async ({ page, context }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async () => { throw new Error("denegado"); } },
    });
  });
  const external: string[] = [];
  await context.route("https://wa.me/**", async (route) => {
    external.push(route.request().url());
    await route.abort();
  });
  await page.goto("/#cotizar");
  const quote = page.locator("rs-quote");
  const next = quote.getByRole("button", { name: "Continuar" });
  const department = quote.getByLabel("Departamento");
  const equipment = quote.getByLabel("Kit de Starlink");
  const plan = quote.getByLabel("Plan mensual (opcional)");
  const review = quote.getByRole("button", { name: "Revisar cotización" });
  await next.click();
  await expect(department).toBeFocused();
  await expect(department).toHaveAttribute("aria-describedby", "quote-department-error");
  const departments = await department.locator("option").evaluateAll((options) =>
    options.map((option) => (option as HTMLOptionElement).value).filter(Boolean),
  );
  expect(new Set(departments).size).toBe(14);
  for (const name of departments) {
    await department.selectOption(name);
    await next.click();
    await expect(quote.locator('[data-amount="travel"]')).toHaveText("Consultar según ubicación");
    await quote.getByRole("button", { name: "Volver a Propiedad" }).click();
    await expect(department).toHaveValue(name);
  }
  await expect(quote.getByText(/Podés continuar sin un punto exacto/)).toBeVisible();
  await department.selectOption("Santa Ana");
  await next.click();
  await expect(quote.getByText(/Podés solicitar la inspección con o sin equipo propio/)).toContainText("Si te falta el kit, lo compramos por vos.");
  await review.click();
  await expect(equipment).toBeFocused();
  await expect(plan).toHaveValue("");
  const planPrice = quote.locator("#quote-plan-price");
  await expect(planPrice).toBeHidden();
  await plan.selectOption("residencial-100");
  await expect(equipment).toHaveAttribute("aria-invalid", "true");
  await expect(quote.locator("#quote-equipment-error")).toBeVisible();
  await expect(plan).toHaveAccessibleDescription("Mensualidad: Consultar por dirección");
  await expect(planPrice).toBeInViewport();
  const estimateUpdate = quote.locator('[data-estimate-update][role="status"]');
  await expect(estimateUpdate).toHaveAttribute("aria-live", "polite");
  await expect(estimateUpdate).toHaveAttribute("aria-atomic", "true");
  await equipment.selectOption("compra");
  await expect(equipment).not.toHaveAttribute("aria-invalid", "true");
  await expect(quote.locator("#quote-equipment-error")).toBeHidden();
  await plan.focus();
  await plan.selectOption("residencial-100");
  await expect(plan).toBeFocused();
  await expect(estimateUpdate).toContainText("Mensualidad: Consultar por dirección.");
  await expect(quote.locator("[data-monthly]")).toHaveText("Mensualidad: Consultar por dirección");
  await plan.selectOption("residencial-max");
  await expect(quote.locator("[data-monthly]")).toHaveText("Mensualidad: Consultar por dirección");
  await review.click();
  const residentialDraft = new URL((await quote.getByRole("link", { name: "Abrir WhatsApp" }).getAttribute("href"))!).searchParams.get("text");
  expect(residentialDraft).toBe([
    "Hola, quisiera solicitar una inspección para instalar Starlink.",
    "Casa o rancho propio · Santa Ana · Aún no tengo el kit · Residencial Max",
  ].join("\n"));
  await expect(quote.locator('[data-amount="kit"]')).toHaveText("Por confirmar");
  await expect(quote.locator('[data-amount="travel"]')).toHaveText("Consultar según ubicación");
  await expect(quote.locator("output")).toHaveText("US$200");
  await quote.getByRole("button", { name: "Editar equipo" }).click();
  await plan.selectOption("itinerante-100");
  await expect(planPrice).toHaveText("Mensualidad de referencia: US$55/mes");
  await expect(estimateUpdate).toContainText(/Mensualidad de referencia: 55 .* al mes/);
  await expect(quote.locator("[data-monthly]")).toContainText("US$55/mes");
  await expect(quote.locator('[data-amount="firstMonth"]')).toHaveText("No aplica");
  await expect(quote.locator("output")).toHaveText("US$200");
  await equipment.selectOption("propio");
  await plan.selectOption("");
  await expect(planPrice).toBeHidden();
  await expect(quote.locator('[data-amount="kit"]')).toHaveText("Ya disponible");
  await expect(estimateUpdate).toContainText(/Estimado parcial: 200 .*Kit: Ya disponible.*Plan mensual por definir/);
  await expect(quote.locator("output")).toHaveText("US$200");
  await review.click();
  const whatsapp = quote.getByRole("link", { name: "Abrir WhatsApp" });
  const url = new URL((await whatsapp.getAttribute("href"))!);
  const draft = url.searchParams.get("text")!;
  expect(draft).toBe([
    "Hola, quisiera solicitar una inspección para instalar Starlink.",
    "Casa o rancho propio · Santa Ana · Ya tengo el kit · Plan por definir",
  ].join("\n"));
  await expect(quote.getByText(/Revisamos tu ubicación para confirmar qué necesita la instalación/)).toContainText("Si aplica, consultá el costo de la visita y el desplazamiento según tu ubicación.");
  await expect(quote.getByText(/En la inspección definimos qué materiales hacen falta/)).toHaveText("En la inspección definimos qué materiales hacen falta. Te pasamos la propuesta y los compramos después de que la aprobés.");
  await expect(quote.getByText(/WhatsApp abre un borrador/)).toHaveText("WhatsApp abre un borrador que podés revisar antes de enviarlo. Si hace falta una visita, la coordinamos después.");
  await expect(quote.locator(".estimate")).toContainText("Confirmamos el total después de revisar la ubicación y realizar la visita técnica si aplica.");
  expect(url.search).toBe("?text=" + encodeURIComponent(draft));
  expect(external).toHaveLength(0);
  await quote.getByRole("button", { name: "Copiar mensaje" }).click();
  await expect(quote.getByLabel("Mensaje para copiar")).toHaveValue(draft);
  await whatsapp.click();
  await expect.poll(() => external.length).toBe(1);
  await quote.getByRole("button", { name: "Editar equipo" }).click();
  await expect(equipment).toHaveValue("propio");
  await equipment.selectOption("asesoria");
  await review.click();
  await expect(quote.locator("[data-review-summary]")).toContainText("Quiero asesoría");
  await expect(quote.locator('[data-amount="kit"]')).toHaveText("Por confirmar");
});

test("agrega y quita un punto de referencia sin cambiar el estimado", async ({ page, context }) => {
  await context.setGeolocation({ latitude: 13.6929, longitude: -89.2182 });
  await context.grantPermissions(["geolocation"]);
  const external: string[] = [];
  await context.route(/https:\/\/(www\.google\.com\/maps|wa\.me)/, async (route) => {
    external.push(route.request().url());
    await route.abort();
  });
  await page.goto("/#cotizar");
  const quote = page.locator("rs-quote");
  const locate = quote.getByRole("button", { name: "Usar mi ubicación actual" });
  const remove = quote.getByRole("button", { name: "Quitar ubicación" });
  const next = quote.getByRole("button", { name: "Continuar" });
  const review = quote.getByRole("button", { name: "Revisar cotización" });
  const map = quote.getByRole("link", { name: "Ver en Google Maps" });
  const whatsapp = quote.getByRole("link", { name: "Abrir WhatsApp" });
  await expect(remove).toBeHidden();
  await locate.focus();
  await page.keyboard.press("Enter");
  await expect(remove).toBeFocused();
  await expect(quote.locator("[data-location-status]")).toHaveText("Ubicación agregada.");
  await quote.getByLabel("Departamento").selectOption("San Salvador");
  await next.click();
  await quote.getByLabel("Kit de Starlink").selectOption("propio");
  await review.click();

  const mapsURL = "https://www.google.com/maps/search/?api=1&query=13.6929%2C-89.2182";
  await expect(map).toHaveAttribute("href", mapsURL);
  const draft = new URL((await whatsapp.getAttribute("href"))!).searchParams.get("text");
  expect(draft).toContain(`Punto de referencia: ${mapsURL}`);
  await expect(quote.locator("output")).toHaveText("US$200");

  await quote.getByRole("button", { name: "Editar equipo" }).click();
  await quote.getByRole("button", { name: "Volver a Propiedad" }).click();
  await remove.click();
  await expect(locate).toBeFocused();
  await next.click();
  await review.click();
  await expect(map).toBeHidden();
  expect(new URL((await whatsapp.getAttribute("href"))!).searchParams.get("text")).not.toContain("Punto de referencia");
  expect(external).toEqual([]);
});

test("permite continuar cuando el navegador rechaza el acceso a la ubicación", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.geolocation, "getCurrentPosition", {
      value: (_success: PositionCallback, failure: PositionErrorCallback) =>
        failure({ code: 1, message: "denegado", PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 }),
    });
  });
  await page.goto("/#cotizar");
  const quote = page.locator("rs-quote");
  await quote.getByRole("button", { name: "Usar mi ubicación actual" }).click();
  await expect(quote.locator("[data-location-status]")).toContainText("Podés continuar sin agregarla o pegar un enlace de Google Maps.");
  await quote.getByLabel("Departamento").selectOption("San Salvador");
  await quote.getByRole("button", { name: "Continuar" }).click();
  await expect(quote.getByRole("heading", { name: "¿Ya tenés el equipo?" })).toBeFocused();
});

test("valida, conserva y permite quitar un enlace pegado de Google Maps", async ({ page }) => {
  await page.goto("/#cotizar");
  const quote = page.locator("rs-quote");
  const maps = quote.getByLabel("Enlace de Google Maps");
  const next = quote.getByRole("button", { name: "Continuar" });
  const review = quote.getByRole("button", { name: "Revisar cotización" });
  const reviewMap = quote.getByRole("link", { name: "Ver en Google Maps" });
  const whatsapp = quote.getByRole("link", { name: "Abrir WhatsApp" });
  await quote.getByLabel("Departamento").selectOption("Santa Ana");

  for (const invalid of ["sin enlace", "https://maps.app.goo.gl.example.com/lugar", "https://www.google.com/search?q=mapa"]) {
    await maps.fill(invalid);
    await next.click();
    await expect(maps).toBeFocused();
    await expect(maps).toHaveAttribute("aria-invalid", "true");
    await expect(maps).toHaveAccessibleDescription("Pegá un enlace válido de Google Maps o dejá el campo vacío.");
  }

  const shareLink = "https://maps.app.goo.gl/ejemplo";
  await maps.fill(shareLink);
  await expect(maps).not.toHaveAttribute("aria-invalid", "true");
  await next.click();
  await quote.getByLabel("Kit de Starlink").selectOption("propio");
  await review.click();
  await expect(reviewMap).toHaveAttribute("href", shareLink);
  expect(new URL((await whatsapp.getAttribute("href"))!).searchParams.get("text")).toContain(`Punto de referencia: ${shareLink}`);

  await quote.getByRole("button", { name: "Editar equipo" }).click();
  await quote.getByRole("button", { name: "Volver a Propiedad" }).click();
  await expect(maps).toHaveValue(shareLink);
  await quote.getByRole("button", { name: "Quitar ubicación" }).click();
  await expect(maps).toHaveValue("");
  await next.click();
  await review.click();
  await expect(reviewMap).toBeHidden();
  expect(new URL((await whatsapp.getAttribute("href"))!).searchParams.get("text")).not.toContain("Punto de referencia");
});
