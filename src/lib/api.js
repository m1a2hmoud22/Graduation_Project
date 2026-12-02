// Backend from the Shifa API documentation. All calls go through request().
export const API_BASE = import.meta.env.VITE_API_BASE || 'https://smart-healthcare-backend-brown.vercel.app/api/v1'

const TOKEN_KEY = 'shifa.token'
const USER_KEY = 'shifa.user'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const getStoredUser = () => {
  try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null }
}
export function saveSession(data) {
  if (data?.token) localStorage.setItem(TOKEN_KEY, data.token)
  if (data?.data?.user) localStorage.setItem(USER_KEY, JSON.stringify(data.data.user))
}
export function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

// Called when a request with a token gets 401 (expired or invalid token).
let onUnauthorized = () => {}
export const setUnauthorizedHandler = (fn) => { onUnauthorized = fn }

export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status }
}

// Turns { fees: { lte: 450 }, search: 'x' } into fees[lte]=450&search=x and skips empty values.
export function toQuery(params = {}) {
  const qs = new URLSearchParams()
  const add = (key, val) => {
    if (val === undefined || val === null || val === '') return
    if (typeof val === 'object') Object.entries(val).forEach(([k, v]) => add(`${key}[${k}]`, v))
    else qs.append(key, val)
  }
  Object.entries(params).forEach(([k, v]) => add(k, v))
  const s = qs.toString()
  return s ? `?${s}` : ''
}

export async function request(path, { method = 'GET', body, query } = {}) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`
  let res
  try {
    res = await fetch(`${API_BASE}${path}${toQuery(query)}`, {
      method, headers, body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('Cannot reach the server. Check your connection and try again.', 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && token && !path.endsWith('/login')) onUnauthorized()
    throw new ApiError(data.message || `Request failed (${res.status})`, res.status)
  }
  return data
}

const roleBase = (role) => (role === 'doctor' ? '/doctors' : '/patients')

// ---- Auth (admins log in through the patient endpoint, per docs) ----
export const login = (role, { email, password }) =>
  request(`${roleBase(role)}/login`, { method: 'POST', body: { email, password } })
export const signup = (role, { name, email, password, passwordConfirm }) =>
  request(`${roleBase(role)}/signup`, { method: 'POST', body: { name, email, password, passwordConfirm } })
export const updatePassword = (role, body) =>
  request(`${roleBase(role)}/updatePassword`, { method: 'PATCH', body })

// ---- Patient (self) ----
export const getMyPatient = () => request('/patients/me')
export const updateMyPatient = (body) => request('/patients/me', { method: 'PATCH', body })
export const deleteMyPatient = () => request('/patients/me', { method: 'DELETE' })

// ---- Doctor (self) ----
export const getMyDoctor = () => request('/doctors/me')
export const updateMyDoctor = (body) => request('/doctors/me', { method: 'PATCH', body })
export const deleteMyDoctor = () => request('/doctors/me', { method: 'DELETE' })

// ---- Public doctors ----
export const listDoctors = (query) => request('/doctors', { query })
export const getDoctor = (id) => request(`/doctors/${id}`)

// ---- Admin / doctor: patients ----
export const listPatients = (query) => request('/patients', { query })
export const getPatient = (id) => request(`/patients/${id}`)
export const togglePatientActive = (id) => request(`/patients/active/${id}`, { method: 'PATCH' })
export const updatePatient = (id, body) => request(`/patients/${id}`, { method: 'PATCH', body })
export const deletePatient = (id) => request(`/patients/${id}`, { method: 'DELETE' })

// ---- Admin: doctors ----
export const listAllDoctors = (query) => request('/doctors/admin/all', { query })
export const toggleDoctorActive = (id) => request(`/doctors/active/${id}`, { method: 'PATCH' })
export const updateDoctor = (id, body) => request(`/doctors/${id}`, { method: 'PATCH', body })
export const deleteDoctor = (id) => request(`/doctors/${id}`, { method: 'DELETE' })
