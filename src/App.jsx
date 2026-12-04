import { useContext } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./Pages/Home/Home.jsx";
import Login from "./Pages/Login/Login.jsx";
import Signup from "./Pages/Register/Signup.jsx";
import Profile from "./Pages/Profile/Profile.jsx";
import Product from "./Pages/Product/Product.jsx";
import Categoris from "./Pages/Categories/Categoris.jsx";


import "./App.css";
import MyContext from "./Components/Context/Context.jsx";
import { MyProvider } from "./Components/Context/ContextProvider.jsx";

function AppContent() {
  const { theme, toggleTheme } = useContext(MyContext);

  return (
    <div className={`app ${theme}`}>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/product" element={<Product />} />
          <Route path="/categ" element={<Categoris />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default function App() {
  return (
    <MyProvider>
      <AppContent />
    </MyProvider>

  );
}