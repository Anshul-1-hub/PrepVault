import { useNavigate, Link, useLocation } from "react-router-dom";
import { authClient } from "../lib/auth";
import { useQueryClient } from "@tanstack/react-query";
// import PrepVaultLogo from "../assets/PrepVaultLogo";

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
        <nav className="bg-navy p-6 flex items-center justify-between text-cream font-bold">
            <span onClick={() => navigate("/")} className="cursor-pointer hover:text-white">PrepVault</span>
            <div className="flex gap-12">
                <Link to="/dashboard" className="hover:text-white">Dashboard</Link>
                <Link to="/experiences" className="hover:text-white">Experiences</Link>
                <Link to="/questions" className="hover:text-white">Questions</Link>
                <Link to="/resources" className="hover:text-white">Resources</Link>
                <Link to="/drives" className="hover:text-white">Drives</Link>
            </div>
            <button onClick={handleSignout} className="cursor-pointer hover:text-white">Sign Out</button>
        </nav>
    )
}