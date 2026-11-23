import axios from 'axios'
import type { CarResponse } from './types'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080' })
export async function getCars(): Promise<CarResponse[]> { const response = await api.get('/api/cars'); return response.data._embedded.cars }
export async function deleteCar(url: string) { await api.delete(url) }
export async function addCar(car: CarResponse) { await api.post('/api/cars', car) }
export async function updateCar(entry: { url: string; car: CarResponse }) { await api.put(entry.url, entry.car) }
