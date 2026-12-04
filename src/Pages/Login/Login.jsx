import React, { useState } from "react";
import './Login.css'
import { Link, NavLink, useNavigate } from "react-router-dom";


export default function Login() {
  const nav = useNavigate()
  const [key, setkey] = useState({
    email: "",
    password: ""
  })

const handle = (e)=>{
    setkey({
      ...key,
      [e.target.name]:e.target.value
    }
    )
}
const data = JSON.parse(localStorage.getItem("form"))




const onClick= ()=>{
  if(key.email === data.email && key.password === data.password){
      localStorage.setItem("isLoggedIn", "true");
    // nav("/profile")
  }
  else {
    alert("Enter a correct password")
  }
}

  return (
  <div className='bgcolor'>
    <div className="login-page">
      <div className="login-box">

        <h1>Login!..</h1>


        <form >

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              name='email'
              onChange={handle}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              name='password'
              onChange={handle}
            />
          </div>

          <div className="options">
            <label>
              <input type="checkbox" />
              Remember me..
            </label>

            <a href="#">Forgot Password?</a>
          </div>

          <Link to={"/profile"}><button  type="submit" onClick={onClick}>Login</button></Link>

        </form>

        <p className="signup">

          <NavLink to="/signup">Register</NavLink>
        </p>

      </div>
    </div>
  </div>
)
}
