import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
      const [isLoggedIn,setIsLoggedIn]=useState(false)

  useEffect(()=>{
    const login =localStorage.getItem("isLoggedIn")
    if (login === "true"){
      setIsLoggedIn(true)
    }
  },[])
  return (
    <Container fluid className="navbar-container">
      <nav className="navbar-box">

        <div className="navbar-brand">
          LUXE<span>TIME</span>
        </div>

        <div className="nav-links">

          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/product">Products</NavLink>
          <NavLink to="/categ" >Categories</NavLink>
            {
              isLoggedIn ?(
                <NavLink to="/profile" >Profile</NavLink>)
                : (<NavLink to="/login" className="login-btn">Login</NavLink>)
            }
          

        </div>

      </nav>
    </Container>
  );
}