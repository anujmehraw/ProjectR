import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();
  const passwordRef = useRef(null);   

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setError("");
    navigate("/type");
  }

  function handleEmailEnter(e) {   
    if (e.key === "Enter") {
      e.preventDefault();
      passwordRef.current.focus();
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">

      <form
        onSubmit={handleLogin}
        className="w-[420px] bg-[#2a2b38] p-8 rounded-xl"
      >

        <h2 className="text-white text-2xl mb-6 text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 mb-4 rounded bg-[#1f2029] text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={handleEmailEnter}   
        />

        <input
          ref={passwordRef}   
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-4 rounded bg-[#1f2029] text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-400 text-sm mb-3">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!email || !password}
          className="w-full bg-yellow-200 py-3 rounded disabled:opacity-50"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;