import React, {useState} from 'react'
import {useNavigate} from "react-router-dom";
import axios from "axios";

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(
        {
            email: "",
            password: "",
            name: "",
            mobile: "",
        }
    );

    function handleRegister(e) {
        e.preventDefault();
        console.log(formData)


        axios.post("http://localhost:2000/auth/register", formData).then((res) => {
            console.log(res)
            if (res.status === 201) {
                alert("Register Successful")
                navigate("/login");
            }
        })
            .catch(error => {
                alert("Check the console once, registration is unsuccessful")
                console.error(error.response?.data?.message);
            })

    }

    function handleChange(e) {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    return (
        <div className="container">
            <div className="row d-flex justify-content-center">
                <form className="col-12 col-md-6" onSubmit={handleRegister}>
                    <div className="mb-3">
                        <h2>Register</h2>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="name"
                               className="form-label">Name</label>
                        <input className="form-control" type="text" id="name"
                               name="name" placeholder="Name"
                               onChange={handleChange}/>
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
                        <label htmlFor="mobile"
                               className="form-label">Mobile</label>
                        <input className="form-control" type="text" id="mobile"
                               name="mobile" placeholder="Mobile"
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
