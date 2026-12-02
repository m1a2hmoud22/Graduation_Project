import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { AuthProvider, RequireRole, homeFor, useAuth } from './lib/auth'
import Login from './pages/Login'
import Register from './pages/Register'
import DoctorsList from './pages/DoctorsList'
import DoctorDetails from './pages/DoctorDetails'
import Password from './pages/Password'
import PatientView from './pages/PatientView'
import PatientProfile from './pages/patient/PatientProfile'
import DoctorProfile from './pages/doctor/DoctorProfile'
import AdminPatients from './pages/admin/AdminPatients'
import AdminPatientEdit from './pages/admin/AdminPatientEdit'
import AdminDoctors from './pages/admin/AdminDoctors'
import AdminDoctorEdit from './pages/admin/AdminDoctorEdit'

// Logged-in users skip the auth pages; everyone else sees them.
function GuestOnly({ children }) {
  const { user } = useAuth()
  return user ? <Navigate to={homeFor(user.role)} replace /> : children
}

const only = (roles, el) => <RequireRole roles={roles}>{el}</RequireRole>

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
          <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
          <Route element={<Layout />}>
            <Route path="/doctors" element={<DoctorsList />} />
            <Route path="/doctors/:id" element={<DoctorDetails />} />
            <Route path="/account/password" element={only(['patient', 'doctor', 'admin'], <Password />)} />
            <Route path="/patient" element={only(['patient'], <PatientProfile />)} />
            <Route path="/doctor" element={only(['doctor'], <DoctorProfile />)} />
            <Route path="/doctor/patients" element={only(['doctor', 'admin'], <PatientView />)} />
            <Route path="/admin" element={<Navigate to="/admin/patients" replace />} />
            <Route path="/admin/patients" element={only(['admin'], <AdminPatients />)} />
            <Route path="/admin/patients/:id" element={only(['admin'], <AdminPatientEdit />)} />
            <Route path="/admin/doctors" element={only(['admin'], <AdminDoctors />)} />
            <Route path="/admin/doctors/:id" element={only(['admin'], <AdminDoctorEdit />)} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
