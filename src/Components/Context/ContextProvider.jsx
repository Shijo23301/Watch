import { useState } from "react";
import MyContext from "./Context";

export function MyProvider({ children }) {
  const [theme, setTheme] = useState("");

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "dark" ? "light" : "dark"
    );
  };

  return (
    <MyContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </MyContext.Provider>
  );
}