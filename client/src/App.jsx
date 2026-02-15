import React from 'react'
import {Route, Routes} from "react-router-dom";
import Navigation from "./components/Navigation.jsx";
import Login from "./components/Login.jsx";
import Home from "./components/Home.jsx";
import Register from "./components/Register.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Dashboard from "./components/Dashboard.jsx";

function App() {
    return (
        <div>
            <Navigation/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/dashboard" element={
                    <ProtectedRoute>
                        <Dashboard/>
                    </ProtectedRoute>

                }/>
            </Routes>
        </div>
    )
}

export default App
