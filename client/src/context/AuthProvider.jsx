import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/./API.jsx";
import AuthContext from "./AuthContext.jsx";

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    async function refreshUser() {
        try {
            await API.post("/auth/refresh-token").then(res => {
                console.log(res.data);
                // response contains { accessToken, user }
                if (res.data?.accessToken) {
                    localStorage.setItem("token", res.data.accessToken);
                }
                setUser(res.data?.user ?? null);
            })
        } catch (err) {
            console.log(`Error from auth Context file: ${err}`);
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        refreshUser()
    }, [])

    const logoutUser = async () => {
        await API.post("/auth/logout").then(res => {
            console.log(res);
            localStorage.removeItem("token");
            setUser(null);
            navigate("/login");
        })
    }
    const loginUser = (data) => {
        localStorage.setItem("token", data.token)
        setUser(data.user)
        setLoading(false);
        navigate("/dashboard");
    }
    return (<div>
        <AuthContext.Provider value={{ user, loading, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    </div>)
}

export default AuthProvider;
