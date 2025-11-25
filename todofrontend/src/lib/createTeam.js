export default async function createTeam(name, owner) {
    const res = await fetch("http://localhost:8000/teams/createTeam", {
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
    const res = await fetch("http://localhost:8000/teams/deleteTeam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            teamId
        }),
    });
}

export async function getTeamInfo(teamId) {
    const res = await fetch("http://localhost:8000/teams/getTeamInfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            teamId
        }),
    });

    return await res.json();
}

export async function createTask(teamId, task) {
    const res = await fetch("http://localhost:8000/tasks/createTask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            teamId,
            task
        }),
    });

    return await res.json();
}

export async function deleteTask(teamId, index) {
    const res = await fetch("http://localhost:8000/tasks/deleteTask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            teamId,
            index
        }),
    });

    return await res.json();
}