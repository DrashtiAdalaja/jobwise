import React, { useState } from "react";
import { registerWithEmail, signInWithGoogle } from "../firebase";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState(""); // Date of Birth
  const navigate = useNavigate();

  const handleRegister = async (e) => {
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

    if (!dob) {
      alert("Please select your date of birth.");
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    if (age < 18) {
      alert("You must be at least 18 years old.");
      return;
    }

    try {
      const user = await registerWithEmail(email, password);
      alert("Registered successfully as " + user.email);
      navigate("/dashboard");
    } catch (error) {
      alert("Registration failed: " + error.message);
    }
  };

  const handleGoogleRegister = async () => {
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
      <h2>Register to JobWise</h2>
      <form onSubmit={handleRegister}>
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
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
          style={{ padding: "0.5rem", margin: "0.5rem" }}
        />
        <br />
        <button
          type="submit"
          style={{ padding: "0.5rem 1rem", fontSize: "16px", marginTop: "0.5rem" }}
        >
          Register
        </button>
      </form>

      <p style={{ margin: "1rem 0" }}>— OR —</p>

      <button
        onClick={handleGoogleRegister}
        style={{ padding: "0.5rem 1rem", fontSize: "16px" }}
      >
        Continue with Google
      </button>
    </div>
  );
}

export default Register;