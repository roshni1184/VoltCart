import api from "./axios.js";

// ---------- Auth ----------
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  me: () => api.get("/auth/me"),
  updateProfile: (data) => api.put("/auth/profile", data),
};

// ---------- Categories ----------
export const categoryAPI = {
  getAll: (params) => api.get("/categories", { params }),
  getOne: (idOrSlug) => api.get(`/categories/${idOrSlug}`),
  create: (formData) =>
    api.post("/categories", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  update: (id, formData) =>
    api.put(`/categories/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  remove: (id) => api.delete(`/categories/${id}`),
};

// ---------- Products ----------
export const productAPI = {
  getAll: (params) => api.get("/products", { params }),
  getOne: (idOrSlug) => api.get(`/products/${idOrSlug}`),
  create: (formData) =>
    api.post("/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  update: (id, formData) =>
    api.put(`/products/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  remove: (id) => api.delete(`/products/${id}`),
};

// ---------- Orders ----------
// ---------- Orders ----------
export const orderAPI = {
  create: (data) => api.post("/orders", data),

  createRazorpayOrder: (data) =>
    api.post("/orders/create-razorpay-order", data),

  verifyPayment: (data) =>
    api.post("/orders/verify-payment", data),

  getMy: () => api.get("/orders/my"),

  getOne: (id) => api.get(`/orders/${id}`),

  getAll: (params) => api.get("/orders", { params }),

  updateStatus: (id, data) =>
    api.put(`/orders/${id}/status`, data),

  remove: (id) => api.delete(`/orders/${id}`),
};
// ---------- Contact ----------
export const contactAPI = {
  submit: (data) => api.post("/contact", data),
  getAll: () => api.get("/contact"),
  updateStatus: (id, data) => api.put(`/contact/${id}`, data),
  remove: (id) => api.delete(`/contact/${id}`),
};

// ---------- Quotes ----------
export const quoteAPI = {
  submit: (data) => api.post("/quotes", data),
  getAll: () => api.get("/quotes"),
  updateStatus: (id, data) => api.put(`/quotes/${id}`, data),
  remove: (id) => api.delete(`/quotes/${id}`),
};
