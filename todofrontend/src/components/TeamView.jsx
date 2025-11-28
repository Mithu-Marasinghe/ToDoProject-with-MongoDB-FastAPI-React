import { useEffect, useState } from "react";
import { createTeam, deleteTeam, findTeams } from "../lib/teamdata";
import { useNavigate } from "react-router-dom";
import { confirmInvite } from "../lib/invitation";

export default function TeamsView({ user_id }) {
    const [teams, setTeams] = useState([]);
    const [newTeamName, setNewTeamName] = useState("");
    const [shouldRefresh, setShouldRefresh] = useState(false);
    const [joinToken, setJoinToken] = useState("");
    const [tokenError, setTokenError] = useState("");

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

    const handleJoin = async(e) => {
        e.preventDefault();

        if (joinToken != "") {
            const res = await confirmInvite(joinToken, user_id);
            if (res.message) {
                setTokenError(res.message);
            }
            setShouldRefresh(!shouldRefresh); 
        } else {
            setTokenError("Please Enter a Code");
        }
    }

    return (
        <div className="teams-container">
            <h2>Welcome {user_id}</h2>
            <div className="create-join-forms">
                <form className="create-form" onSubmit={handleSubmit}>
                    <input name="teamName" onChange={(e) => setNewTeamName(e.target.value)} value={newTeamName} placeholder="Enter Team Name" />
                    <button className="submit-button" type="submit">Create Team</button>
                </form>
                
                <form className="create-form" onSubmit={handleJoin}>
                    <input name="joinToken" onChange={(e) => setJoinToken(e.target.value)} value={joinToken} placeholder="Enter Code" />
                    {(tokenError) && <p>{tokenError}</p>}
                    <button className="submit-button" type="submit">Join Team</button>
                </form>
            </div>
            
            <h2>Your Teams</h2>
            <div className="team-view">
                {teams.map((team, index) => (
                    <div className="single-team" key={index}>
                        {team.name} <br />
                        <div className="button-container">
                            <button className="view-button" onClick={() => {
                                navigate(`/teamlist?team_id=${team._id}`);
                            }}>View</button>
                            <button className="delete-button" onClick={() => {
                                deleteTeam(team._id);
                                setShouldRefresh(!shouldRefresh);
                                }}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
