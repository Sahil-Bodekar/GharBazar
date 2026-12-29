import { useState } from "react";
import axios from "axios";

const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth`;
function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false); // login ya register?
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
  });
  const [error, setError] = useState("");

  // jis input me type karo, wahi field update hogi
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); // page reload rokta hai
    setError("");
    try {
      const url = isRegister ? `${API}/register` : `${API}/login`;
      const res = await axios.post(url, form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      onLogin(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Kuch galat ho gaya");
    }
  };

  const input = (name, placeholder, type = "text") => (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={form[name]}
      onChange={handleChange}
      required
    />
  );

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <h2>{isRegister ? "Register" : "Login"}</h2>
      {isRegister && input("name", "Naam")}
      {input("email", "Email", "email")}
      {input("password", "Password", "password")}
      {isRegister && input("phone", "Phone")}
      {isRegister && input("city", "City")}
      {error && <p className="error">{error}</p>}
      <button type="submit">{isRegister ? "Register" : "Login"}</button>
      <button
        type="button"
        onClick={() => {
          setIsRegister(!isRegister);
          setError("");
        }}
      >
        {isRegister ? "Already have an account login" : "create new account"}
      </button>
    </form>
  );
}

export default Auth;
