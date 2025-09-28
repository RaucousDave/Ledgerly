import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const { data, error } = await login(email, password);

    if (error) {
      setError(error.message);
    } else {
      navigate("/dashboard");
    }
  };
  return (
    <section className="min-h-screen flex flex-col items-center justify-center">
      <form
        className="flex flex-col gap-1.5 border-2 px-8 py-6"
        onSubmit={handleLogin}
      >
        <h1 className="text-center text-2xl font-medium">Login</h1>
        <div className="flex flex-col">
          <label htmlFor="email" className="opacity-60">
            Email
          </label>
          <input
            type="email"
            name=""
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            className="border-2 p-1 rounded"
            placeholder="johndoe@gmail.com"
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password" className="opacity-60">
            Password
          </label>
          <input
            type="password"
            className="border-2 p-1 rounded"
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            required
          />
        </div>
        <button
          type="submit"
          className="text-center w-full bg-blue-600 px-6 py-1 text-white rounded"
        >
          Login
        </button>
        {error && <p>{error}</p>}
        <div className="flex gap-1.5 justify-between">
          <p className="opacity-60">Don't have an account?</p>
          <Link to="/create" className="text-blue-600 opacity-80">
            Create one
          </Link>
        </div>
      </form>
    </section>
  );
}
