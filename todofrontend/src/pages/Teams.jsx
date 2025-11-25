import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import TeamView from "../components/TeamView";
import findTeams from "../lib/findTeams";

export default function TeamsPage() {
    const [searchParams] = useSearchParams();
    const user_id = searchParams.get("user_id");

    return <TeamView user_id={user_id} />;
}
