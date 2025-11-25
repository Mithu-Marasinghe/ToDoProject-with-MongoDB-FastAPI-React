import { useEffect, useState } from "react";
import findTeams from "../lib/findTeams";
import createTeam, { deleteTeam } from "../lib/createTeam";
import { useNavigate } from "react-router-dom";

export default function TeamsView({ user_id }) {
    const [teams, setTeams] = useState([]);
    const [newTeamName, setNewTeamName] = useState("");
    const [shouldRefresh, setShouldRefresh] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        if (!user_id) return;

        async function fetchData() {
            console.log("Finding the teams");
            const result = await findTeams(user_id);
            setTeams(result);
            console.log("Your teams:"+result);
        }

        fetchData();
    }, [shouldRefresh]);

    const handleSubmit = async(e) => {
        e.preventDefault();
        if (newTeamName != "") {
            const result = await createTeam(newTeamName, user_id);
            console.log("Fetched the thing");
            setShouldRefresh(!shouldRefresh);
        }
    }

    return (
        <div>
            <h2>Welcome {user_id}</h2>
            <form onSubmit={handleSubmit}>
                <input name="teamName" onChange={(e) => setNewTeamName(e.target.value)} value={newTeamName} placeholder="Enter Team Name" />
                <button type="submit">Create Team</button>
            </form>
            <h2>Your Teams</h2>
            {teams.map((team, index) => (
                <div key={index}>
                    {team.name} <br />
                    <button onClick={() => {
                        navigate(`/teamlist?team_id=${team._id}`);
                    }}>View</button>
                    <button onClick={() => {
                        deleteTeam(team._id);
                        setShouldRefresh(!shouldRefresh);
                        }}>Delete</button>
                </div>
            ))}
        </div>
    );
}
