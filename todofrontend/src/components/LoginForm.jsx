import { useNavigate } from "react-router-dom"
import { login } from "../lib/authdata";
import { useEffect, useState } from "react";

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await login(email, password);

        if (result.message) {
            setMessage(result.message);
        } else if (result.detail) {
            if (Array.isArray(result.detail)) {
                setMessage(result.detail[0].msg);
            } else {
                setMessage(result.detail);
            }
        }

        if (result.message === "Login successful") {
            navigate(`/teams?user_id=${result.user_id}`);
        }
    };

    return (<div className="auth-container">
    <form onSubmit={handleSubmit} className="auth-form">
        <h2>Log In</h2><br />
        
        <label>Email:</label>
        <input name="Email" value={email} placeholder="Enter Email" 
            onChange={(e) => setEmail(e.target.value)}/><br />

        <label>Password:</label>
        <input name="password" type="password" values={password} placeholder="Enter Password" 
            onChange={(e) => setPassword(e.target.value)}/><br />

        <button type="submit" className="submit-button">Log In</button>

        <p className="error-message">{message}</p>

        <p className="auth-external-link">
            New to App?
            <button className="link-button" type="button" onClick={() => navigate("/auth/signup")}>Sign Up Here!</button>
        </p>
    </form>
    </div>
    )
}