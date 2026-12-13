import apiService from "./apiService";

const sitePageApi = {
  // Public — fetch a page's content by key (e.g. 'our-story')
  getPage: (key) => apiService.get(`site-pages/${key}`),

  // Admin — save a page's content
  upsertPage: (key, content) => apiService.put(`site-pages/${key}`, { content }),
};

export default sitePageApi;
