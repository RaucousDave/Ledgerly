import { useAuth } from "../AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <>
      <nav className="flex justify-end items-center">
        <h1 className="text-lg">Welcome, {user?.email}</h1>
        <button onClick={logout} className="bg-blue-600 rounded px-6 py-1.5">
          Logout
        </button>
      </nav>
    </>
  );
}
