import { useNavigate, Link, useLocation } from "react-router-dom";
import { authClient } from "../lib/auth";
import { useQueryClient } from "@tanstack/react-query";

function removeTrailingSlash(str: string): string{
    return str.replace(/\/+$/, '')
}

export default function Navbar(){
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    async function handleSignout(){
        await authClient.signOut()
        queryClient.clear()
        navigate("/login")
    }

    const {pathname} = useLocation()
    const pn = removeTrailingSlash(pathname)
    if(pn === "" || pn === "/login" || pn === "/signup") return null

    return(
        <nav>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/experiences">Experiences</Link>
            <Link to="/questions">Questions</Link>
            <Link to="/resources">Resources</Link>
            <Link to="/drives">Drives</Link>
            <button onClick={handleSignout}>Sign Out</button>
        </nav>
    )
}