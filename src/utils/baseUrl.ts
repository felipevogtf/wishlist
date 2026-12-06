/**
 * Base del sitio, siempre terminada en "/" (o vacía si es la raíz).
 * En GitHub Actions el build recibe `--base /wishlist` sin la barra final,
 * así que no se puede confiar en que BASE_URL la traiga.
 */
function getBaseUrl() {
  const base = import.meta.env.BASE_URL;
  if (base === '/') return '';
  return base.endsWith('/') ? base : `${base}/`;
}

export { getBaseUrl };
