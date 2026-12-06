/** Otra tienda donde también se puede comprar el producto. */
export interface ProductLink {
  url: string;
  /** Precio en esa tienda, tal como se quiere mostrar. Ej: "$59.900 CLP" */
  price?: string;
  /** Tiempo estimado de envío desde esa tienda. */
  shipping?: string;
  /** Nombre de la tienda. Si se omite, se deduce del dominio de `url`. */
  store?: string;
}

/** Producto relacionado que se puede regalar junto con el principal. */
export interface ProductComplement {
  title: string;
  url: string;
  /** Precio tal como se quiere mostrar. Ej: "$49.900 CLP" */
  price?: string;
  /** Foto pequeña del complemento. */
  image?: string;
  /** Nombre de la tienda. Si se omite, se deduce del dominio de `url`. */
  store?: string;
}

export interface Product {
  title: string;
  description: string;
  url: string;
  video: string;
  images: string[];
  /** Precio aproximado, tal como se quiere mostrar. Ej: "$45.000" */
  price?: string;
  /** Tiempo estimado de envío. Ej: "2-3 semanas" */
  shipping?: string;
  /** Nombre de la tienda. Si se omite, se deduce del dominio de `url`. */
  store?: string;
  /** Tiendas alternativas, además del link principal. */
  links?: ProductLink[];
  /** Productos relacionados (otros juegos de la saga, accesorios, etc.). */
  complements?: ProductComplement[];
}
