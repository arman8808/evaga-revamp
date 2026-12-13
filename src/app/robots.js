export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/vendor/',
          '/user/',
          '/api/',
          '/checkout/',
          '/orderStatus',
          '/wishlist',
          '/search',
          '/select-your-interest',
          '/track-order',
        ],
      },
    ],
    sitemap: 'https://www.eevagga.com/sitemap.xml',
    host: 'https://www.eevagga.com',
  };
}
