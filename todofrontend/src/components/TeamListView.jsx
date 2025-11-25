import { useEffect, useState } from "react";
import { createTask, deleteTask, getTeamInfo } from "../lib/createTeam";

export default function TeamListView({ team_id }) {
    const [teamInfo, setTeamInfo] = useState(null);
    const [task, setTask] = useState("");
    const [shouldRefresh, setShouldRefresh] = useState(false);

    useEffect(() => {
        async function fetchData() {
            if (!team_id) return;
            const result = await getTeamInfo(team_id);
            setTeamInfo(result);
        }

        fetchData();
    }, [shouldRefresh]);

    const handleSubmitTask = async (e) => {
        e.preventDefault();

        const result = await createTask(teamInfo._id, task)

        if (result.message) {
            setMessage(result.message);
        } else if (result.detail) {
            setMessage(result.detail);
        }
        setShouldRefresh(!shouldRefresh);
    };


    if (!teamInfo) return <p>Loading team info...</p>;

    return (
        <div>
            <h2>{teamInfo.name}</h2>

            <form onSubmit={handleSubmitTask}>
                <textarea name="task" type="text" placeholder="Enter New Task"
                    onChange={(e) => setTask(e.target.value)}/><br />
                <button type="submit">Add Task</button>
            </form>

            <h2>Task List:</h2>

            {teamInfo.tasks && teamInfo.tasks.length > 0 ? teamInfo.tasks.map((task, index) => (
                <li key={index}>
                    {task}<br />
                    <button onClick={() => {
                        deleteTask(team_id, index);
                        setShouldRefresh(!shouldRefresh);
                        }}>Complete</button>
                </li>
            )) : <p>No tasks for this team</p>}


            <br />
            <h2>Team Members:</h2>
            {teamInfo.members && teamInfo.members.map(member => (
                <li key={member.member_id}>
                    Role: {member.role}, Member ID: {member.member_id}
                </li>
            ))}

        </div>
    );
}
