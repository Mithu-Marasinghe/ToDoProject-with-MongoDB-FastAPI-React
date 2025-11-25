async function signup(email, password, confirmPassword) {
    const res = await fetch("http://localhost:8000/auth/signup", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email,
            password,
            confirm_password: confirmPassword
        })
    });

    return await res.json();
}

export default signup