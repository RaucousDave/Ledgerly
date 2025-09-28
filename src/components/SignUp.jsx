import { useState } from "react";
import { useAuth } from "../AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { signUp } = useAuth();

  const navigate = useNavigate();
  const handleSignUp = async (e) => {
    e.preventDefault();

    const { data, error } = await signUp(email, password);
    // const result = await signUp(email, password);

    console.log(result);
    if (error) {
      setError(error.message);
      return;
    } else {
      navigate("/");
    }
  };
  return (
    <section className="min-h-screen flex flex-col items-center justify-center">
      <form
        className="flex flex-col gap-1.5 border-2 rounded py-6 px-8"
        onSubmit={handleSignUp}
      >
        <h1 className="text-center text-2xl font-medium">SignUp</h1>
        <div className="flex flex-col">
          <label htmlFor="email" className="opacity-60">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            className="border-2 p-1 rounded"
            placeholder="johndoe@gmail.com"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password" className="opacity-60">
            Password
          </label>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 p-1 rounded"
            id="password"
            required
          />
        </div>
        <button
          type="submit"
          className="text-center w-full bg-blue-600 px-6 py-1 text-white rounded"
        >
          Sign Up
        </button>
        {error && <p>{error}</p>}
        <div className="flex gap-1.5 justify-between">
          <p className="opacity-60">Already have an account?</p>
          <Link to="/" className="opacity-80 text-blue-600">
            Login here
          </Link>
        </div>
      </form>
    </section>
  );
}
