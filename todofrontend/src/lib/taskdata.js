const base_url = import.meta.env.VITE_BASE_URL

export async function createTask(teamId, task) {
    const res = await fetch(base_url + "tasks/createTask", {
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
    const res = await fetch(base_url + "tasks/deleteTask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            teamId,
            index
        }),
    });

    return await res.json();
}