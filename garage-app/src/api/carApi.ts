// API-lager byggt med Axios (VG-krav: använd något annat än fetch).
// Samlar alla HTTP-anrop på ett ställe.
import axios from "axios";
import type { Car, CarInput } from "../types/car";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// GET — hämta alla bilar
export const getCars = async (): Promise<Car[]> => {
  const res = await api.get<Car[]>("/cars");
  return res.data;
};

// GET by ID — hämta en bil
export const getCarById = async (id: number): Promise<Car> => {
  const res = await api.get<Car>(`/cars/${id}`);
  return res.data;
};

// POST — skapa ny bil
export const createCar = async (car: CarInput): Promise<Car> => {
  const res = await api.post<Car>("/cars", car);
  return res.data;
};

// PUT — uppdatera bil
export const updateCar = async (id: number, car: Partial<CarInput>): Promise<Car> => {
  const res = await api.put<Car>(`/cars/${id}`, car);
  return res.data;
};

// DELETE — ta bort bil
export const deleteCar = async (id: number): Promise<void> => {
  await api.delete(`/cars/${id}`);
};

// POST — ladda upp bildfil (multipart/form-data)
export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("image", file);
  const res = await axios.post<{ url: string }>("/api/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.url;
};
