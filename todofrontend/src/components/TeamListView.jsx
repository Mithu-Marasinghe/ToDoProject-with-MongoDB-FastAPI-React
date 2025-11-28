import { useEffect, useState } from "react";
import { createTask, deleteTask} from "../lib/taskdata";
import { getTeamInfo } from "../lib/teamdata";
import { createInvite } from "../lib/invitation";

export default function TeamListView({ team_id }) {
    const base_url = import.meta.env.VITE_CURRENT_URL;

    const [teamInfo, setTeamInfo] = useState(null);
    const [task, setTask] = useState("");
    const [shouldRefresh, setShouldRefresh] = useState(false);
    const [invite, setInvite] = useState(null);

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

    const handleInvite = async() => {
        const res = await createInvite(team_id);
        setInvite(res);
    }


    if (!teamInfo) return <p>Loading team info...</p>;

    return (
        <div className="whole-container">
            <div className="left-container">
                <h2>{teamInfo.name}</h2>

                <form className="task-create-form" onSubmit={handleSubmitTask}>
                    <textarea name="task" type="text" placeholder="Enter New Task"
                        onChange={(e) => setTask(e.target.value)}/><br />
                    <button className="submit-button" type="submit">Add Task</button>
                </form>
                <h2>Task List</h2>
                <div className="tasks-container">
                    {teamInfo.tasks && teamInfo.tasks.length > 0 ? teamInfo.tasks.map((task, index) => (
                        <div className="single-task-box" key={index}>
                            {task}<br />
                            <button onClick={async() => {
                                await deleteTask(team_id, index);
                                setShouldRefresh(!shouldRefresh);
                                }}>Complete</button>
                        </div>
                    )) : <p className="error-message">No tasks for this team</p>}
                </div>
                    
                <br />
            </div>
            <div className="members-container">
                <h2>Team Members</h2>
                <div className="invite-container">
                    <button onClick={handleInvite}>
                        Invite Members</button><br />
                    {invite && (
                        <a>
                            Code: {invite}
                        </a>
                    )}
                </div>
                {teamInfo.members && teamInfo.members.map(member => (
                    <p key={member.member_id}>
                        {member.member_id} ({member.role})
                    </p>
                ))}
            </div>
        </div>
    );
}
