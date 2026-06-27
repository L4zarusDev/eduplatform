import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Login from "@/features/auth/pages/Login";

function Dashboard() {
  return <h1 className="text-2xl font-bold">Dashboard</h1>;
}

function Users() {
  return <h1 className="text-2xl font-bold">Usuarios</h1>;
}

function Courses() {
  return <h1 className="text-2xl font-bold">Cursos</h1>;
}

function Payments() {
  return <h1 className="text-2xl font-bold">Pagos</h1>;
}

export default function AppRouter() {
  return (
<BrowserRouter>
  <Routes>
    {/* LOGIN FUERA DEL LAYOUT */}
    <Route path="/login" element={<Login />} />

    {/* LAYOUT PROTEGIDO (por ahora público) */}
    <Route element={<MainLayout />}>
      <Route path="/" element={<h1>Dashboard</h1>} />
      <Route path="/users" element={<h1>Usuarios</h1>} />
      <Route path="/courses" element={<h1>Cursos</h1>} />
      <Route path="/payments" element={<h1>Pagos</h1>} />
    </Route>
  </Routes>
</BrowserRouter>
  );
}