import { useState } from "react";
import Login from "./login.jsx";
import Register from "./register.jsx";
import Toast from "./Toast.jsx";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("login");
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [toast, setToast] = useState({ message: "", show: false });
  const [theme, setTheme] = useState("light");

  // Toast
  const showToast = (msg) => {
    setToast({ message: msg, show: true });
    setTimeout(() => {
      setToast({ message: "", show: false });
    }, 2000);
  };

  // Theme toggle
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className={`app-container ${theme}`}>
      {page === "login" ? (
        <Login
          switchPage={() => setPage("register")}
          registeredUsers={registeredUsers}
          showToast={showToast}
          toggleTheme={toggleTheme}
          theme={theme}
        />
      ) : (
        <Register
          switchPage={() => setPage("login")}
          registeredUsers={registeredUsers}
          setRegisteredUsers={setRegisteredUsers}
          showToast={showToast}
          toggleTheme={toggleTheme}
          theme={theme}
        />
      )}

      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

