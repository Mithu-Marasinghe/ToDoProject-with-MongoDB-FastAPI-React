async function login(email, password) {
    const res = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email,
            password,
        })
    });

    return await res.json();
}

export default login