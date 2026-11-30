// import axios from "axios";

// const api = axios.create({
//    baseURL:import.meta.env.VITE_API_BASE_URL,
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("pavithra_token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;



// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL,
//   timeout: 15000,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // ✅ Attach token automatically
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("pavithra_token");

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // ❗ Optional: global response error handling
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Token expired / unauthorized
//     if (error.response?.status === 401) {
//       localStorage.removeItem("pavithra_token");
//       // Optional: redirect to login
//       // window.location.href = "/login";
//     }

//     return Promise.reject(error);
//   }
// );

// export default api;



import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("pavithra_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
