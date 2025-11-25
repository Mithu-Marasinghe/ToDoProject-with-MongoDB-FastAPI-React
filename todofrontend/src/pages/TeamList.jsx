import { useSearchParams } from "react-router-dom";
import TeamListView from "../components/TeamListView";

export default function TeamListPage() {
    const [searchParams] = useSearchParams();
    const team_id = searchParams.get("team_id");

    return <TeamListView team_id={team_id}/>
}