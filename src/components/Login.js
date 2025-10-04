import React, { useState } from "react";
import { signInWithGoogle, auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // ✅ Validations
    if (!email.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      alert("Logged in successfully as " + userCredential.user.email);
      navigate("/dashboard");
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const user = await signInWithGoogle();
      alert("Logged in as " + user.displayName);
      navigate("/dashboard");
    } catch (error) {
      alert("Google login failed: " + error.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>Login to JobWise</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "0.5rem", margin: "0.5rem" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: "0.5rem", margin: "0.5rem" }}
        />
        <br />
        <button
          type="submit"
          style={{ padding: "0.5rem 1rem", fontSize: "16px", marginTop: "0.5rem" }}
        >
          Login
        </button>
      </form>

      <p style={{ margin: "1rem 0" }}>— OR —</p>

      <button
        onClick={handleGoogleLogin}
        style={{ padding: "0.5rem 1rem", fontSize: "16px" }}
      >
        Continue with Google
      </button>
    </div>
  );
}

export default Login;