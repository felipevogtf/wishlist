const KNOWN_STORES: Record<string, string> = {
  aliexpress: "AliExpress",
  amazon: "Amazon",
  mercadolibre: "Mercado Libre",
  temu: "Temu",
  shein: "Shein",
  falabella: "Falabella",
  paris: "Paris",
  ripley: "Ripley",
  nintendo: "Nintendo",
  govee: "Govee",
  todojuegos: "Todojuegos",
  weplay: "Weplay",
};

/** Devuelve el nombre legible de la tienda a partir del link del producto. */
function getStoreName(url: string, override?: string): string {
  if (override) return override;

  try {
    const hostname = new URL(url).hostname.replace(/^www\./, "");
    const known = Object.keys(KNOWN_STORES).find((key) =>
      hostname.split(".").includes(key)
    );
    return known ? KNOWN_STORES[known] : hostname;
  } catch {
    return "la tienda";
  }
}

export { getStoreName };
