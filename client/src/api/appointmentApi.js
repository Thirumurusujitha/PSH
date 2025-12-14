import api from "./axios";

export const bookAppointmentApi = (data) =>
  api.post("/appointments", data);

export const getAppointmentsApi = () => api.get("/appointments");


export const updateAppointmentStatusApi = (id, status) =>
  api.patch(`/appointments/${id}/status`, { status });