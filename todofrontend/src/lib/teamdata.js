const base_url = import.meta.env.VITE_BASE_URL

export async function findTeams(userId) {
    const res = await fetch(base_url + "teams/getTeams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            userId
        }),
    });

    return await res.json();
}

export async function createTeam(name, owner) {
    const res = await fetch(base_url + "teams/createTeam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            name,
            owner
        }),
    });

    return await res.json();
}

export async function deleteTeam(teamId) {
    const res = await fetch(base_url + "teams/deleteTeam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            teamId
        }),
    });
}

export async function getTeamInfo(teamId) {
    const res = await fetch(base_url + "teams/getTeamInfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            teamId
        }),
    });

    return await res.json();
}
