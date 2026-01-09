import { useState } from "react";

export default function Login({ 
  switchPage, 
  registeredUsers, 
  showToast,
  toggleTheme,
  theme
}) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const { email, password } = form;

    if (!email || !password) return;

    const user = registeredUsers.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      showToast("✅ Login Successful!");
      setForm({ email: "", password: "" });
      setSubmitted(false);
    } else {
      showToast("❌ User not registered! Please register first.");
    }
  };

  const isFormValid = form.email && form.password;

  return (
    <div className="form-container animate-scale">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
          {submitted && !form.email && <span>Email is required</span>}
        </div>

        <div className="input-wrapper">
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
          />
          {submitted && !form.password && <span>Password is required</span>}
        </div>

        <button className="submit-btn" disabled={!isFormValid}>Login</button>
      </form>

      <p>
        Don’t have an account?{" "}
        <span className="switch" onClick={switchPage}>Register</span>
      </p>

      <button onClick={toggleTheme}>
        Switch to {theme === "dark" ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

