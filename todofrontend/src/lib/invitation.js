const base_url = import.meta.env.VITE_BASE_URL

export async function createInvite(teamId) {
    const res = await fetch(base_url + "invite/createInvite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            teamId,
        }),
    });

    return await res.json();
}

export async function confirmInvite(token, userId) {
    const res = await fetch(base_url + "invite/confirmInvite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            token,
            userId
        }),
    });

    return await res.json();
}