async function findTeams(userId) {
    const res = await fetch("http://localhost:8000/teams/getTeams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            userId
        }),
    });

    return await res.json();
}

export default findTeams;
