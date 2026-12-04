
import { useState } from "react";
import "./Signup.css";

export default function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        localStorage.setItem("form", JSON.stringify(form))


        alert("Sign Up Successful!");


    };

    return (
        <div className="signup-container">

            <div className="signup-box">

                <h1>Create Account</h1>
                <p>Sign up to continue</p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                    <input type="text" name="number" id=""
                        placeholder="Enter a Number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                    <input type="test"
                        name="Address" id=""
                        placeholder="Address"
                        value={form.Address}
                        onChange={handleChange}
                        required
                    />


                    <button type="submit">
                        Sign-Up
                    </button>

                </form>

                <p className="login-text">
                    Already have an account?
                    <a href="/login"> Login</a>
                </p>

            </div>

        </div>



    )
}
