import { Button } from "@/components/ui/button";

export default function Login() {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">
      <div className="w-96 bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>

        <input
          className="w-full border p-2 rounded mb-3"
          placeholder="Email"
        />

        <input
          type="password"
          className="w-full border p-2 rounded mb-4"
          placeholder="Password"
        />

        <Button className="w-full">Entrar</Button>
      </div>
    </div>
  );
}