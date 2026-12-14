import { useNavigate } from "react-router-dom";

export default function NotFoundPage(){
    const navigate = useNavigate()

    return(
        <>
            <p>404 Not Found!</p>
            <button onClick={() => navigate("/dashboard")} style={{cursor: "pointer"}}>To dashboard</button>
        </>
    )
}