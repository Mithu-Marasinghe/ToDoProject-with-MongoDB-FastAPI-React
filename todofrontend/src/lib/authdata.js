const base_url = import.meta.env.VITE_BASE_URL

export async function login(email, password) {
    const res = await fetch(base_url + "auth/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email,
            password,
        })
    });

    return await res.json();
}

export async function signup(email, password, confirm_password) {
    const res = await fetch(base_url + "auth/signup", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email,
            password,
            confirm_password
        })
    });

    return await res.json();
}
