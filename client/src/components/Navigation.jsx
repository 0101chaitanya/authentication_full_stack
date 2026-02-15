import React, {useContext} from 'react'
import {Link} from "react-router-dom";
import AuthContext from "../context/AuthContext.jsx";

export default function Navigation() {
    const {user, loginUser, logoutUser} = useContext(AuthContext);
    return (<nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
            <Link className="navbar-brand" to="/">Home</Link>
            <button className="navbar-toggler" type="button"
                    data-bs-toggle="collapse" data-bs-target="#navbarNav"
                    aria-controls="navbarNav" aria-expanded="false"
                    aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                    {
                        !user ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link"
                                          to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link"
                                          to="/register">Register</Link>
                                </li>
                            </>

                        ) : (
                            <>
                                <li className="nav-item">

                                    <button className="nav-link"
                                            onClick={logoutUser}>Logout
                                    </button>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link"
                                          to="/dashbaord">Dashboard</Link>
                                </li>
                            </>
                        )
                    }
                </ul>
            </div>
        </div>
    </nav>)
}
