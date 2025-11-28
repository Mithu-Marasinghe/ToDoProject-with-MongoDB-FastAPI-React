import { useState } from "react";
import { signup } from "../lib/authdata";
import { useNavigate } from "react-router-dom";

export default function SignUpForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password == "") {
            setMessage("Please enter a password")
            return;
        } else if (confirmPassword == "") {
            setMessage("Please confirm your password")
            return;
        }

        const result = await signup(email, password, confirmPassword);

        if (result.message) {
            if (result.message === "User registered successfully") {
                setMessage(result.message + "...");
                setTimeout(() => {
                    navigate("/auth/login");
                }, 2000);
            } else {
                setMessage(result.message);
            }
        } else if (result.detail) {
            setMessage("Invalid Email Format");
        }
    };
    
    return (<div className="auth-container">
    <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2><br />
        
        <label>Email:</label>
        <input name="email" placeholder="Enter Email" value={email}
            onChange={(e) => setEmail(e.target.value)}/><br />

        <label>Password:</label>
        <input name="password" type="password" placeholder="Enter Password" value={password}
            onChange={(e) => setPassword(e.target.value)}/> <br />

        <label>Confirm Password:</label>
        <input name="confirm_password" type="password" placeholder="Repeat Password" value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}/> <br />

        <button type="submit" className="submit-button">Sign Up</button>
        
        <p className="error-message">{message}</p>

        <p className="auth-external-link">
            Already have an account?
            <button type="button" className="link-button" onClick={() => navigate("/auth/login")}>Log in Here!</button>
        </p>
    </form>
    </div>
    )
}