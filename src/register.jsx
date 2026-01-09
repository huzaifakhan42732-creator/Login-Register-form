import { useState } from "react";

export default function Register({ 
  switchPage, 
  registeredUsers, 
  setRegisteredUsers, 
  showToast,
  toggleTheme,
  theme
}) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [submitted, setSubmitted] = useState(false);
  const [strength, setStrength] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (e.target.name === "password") {
      const val = e.target.value;
      if (val.length < 4) setStrength("Weak");
      else if (val.length < 8) setStrength("Medium");
      else setStrength("Strong");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const { name, email, password } = form;

    if (name && email && password) {
      setRegisteredUsers([...registeredUsers, form]);
      showToast("✅ Registration Successful!");
      setForm({ name: "", email: "", password: "" });
      setStrength("");
      setSubmitted(false);
      switchPage();
    }
  };

  const isFormValid = form.name && form.email && form.password;

  return (
    <div className="form-container animate-scale">
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
          />
          {submitted && !form.name && <span>Name is required</span>}
        </div>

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
          {form.password && (
            <span className={`strength ${strength.toLowerCase()}`}>
              Strength: {strength}
            </span>
          )}
        </div>

        <button className="submit-btn" disabled={!isFormValid}>
          Register
        </button>
      </form>

      <p>
        Already have an account?{" "}
        <span className="switch" onClick={switchPage}>Login</span>
      </p>

      <button onClick={toggleTheme}>
        Switch to {theme === "dark" ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}
