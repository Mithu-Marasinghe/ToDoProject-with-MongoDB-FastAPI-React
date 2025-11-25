import { useState } from "react";
import signup from "../lib/signupFunc";
import { useNavigate } from "react-router-dom";

export default function SignUpForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await signup(email, password, confirmPassword);

        if (result.message) {
            setMessage(result.message);
        } else if (result.detail) {
            setMessage(result.detail);
        }
    };
    
    return (<div>
    <form onSubmit={handleSubmit}>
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

        <button type="submit">Sign Up</button>
        
        <p>{JSON.stringify(message)}</p>

        <p>
            Already have an account?
            <button type="button" onClick={() => navigate("/auth/login")}>Log in Here!</button>
        </p>
    </form>
    </div>
    )
}