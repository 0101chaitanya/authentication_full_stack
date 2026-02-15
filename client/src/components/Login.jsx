import React, {useContext, useState} from 'react'
import {useNavigate} from "react-router-dom";
import AuthContext from "../context/AuthContext.jsx";
import axios from "axios";

export default function Login() {
    const {loginUser} = useContext(AuthContext);
    const [loginFormData, setLoginFormData] = useState({
        email: "", password: ""
    });
    const navigate = useNavigate();

    function handleLogin(e) {
        e.preventDefault();
        axios.post("http://localhost:2000/auth/login", loginFormData, {
            //  withCredentials: true
        }).then(res => {
            if (res.status === 200) {
                alert("Login Successful");
                // localStorage.setItem("token", res.data.token);
                // navigate("/");

                loginUser(res.data);
            }
        }).catch(error => {
            alert("Login Failed");
            console.error(error.response?.data?.message);
        })
    }

    function handleChange(e) {
        setLoginFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }

    return (
        <div className="container">
            <div className="row d-flex justify-content-center">
                <form className="col-12 col-md-6" onSubmit={handleLogin}>
                    <div className="mb-3">
                        <h2>Login</h2>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email"
                               className="form-label">Email</label>
                        <input className="form-control" type="email" id="email"
                               name="email" placeholder="Email"
                               onChange={handleChange}/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password"
                               className="form-label">Password</label>
                        <input className="form-control" type="password"
                               id="password"
                               name="password" placeholder="Password"
                               onChange={handleChange}/>
                    </div>
                    <div className="mb-3">
                        <button className="btn btn-success">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
