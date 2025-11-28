import {useSearchParams } from "react-router-dom";
import TeamView from "../components/TeamView";

export default function TeamsPage() {
    const [searchParams] = useSearchParams();
    const user_id = searchParams.get("user_id");

    return <TeamView user_id={user_id} />;
}
