import { useQuery } from "@tanstack/react-query";
import { instance } from "../lib/api";
import { useNavigate, Link } from "react-router-dom";
import Card from "../components/Card";
import { authClient } from "../lib/auth";

type Experience = {
    blogId: string,
    user: {
        name: string,
    },
    company: string,
    role: string,
    status: string,
    content: string
}

export default function ExperiencesPage(){
    const navigate = useNavigate()
    const {data: session} = authClient.useSession()
    
    const {data: exps, isLoading, isError, error} = useQuery({
        queryKey: ["experiences"],
        queryFn: async() => {
            const res = await instance.get("/api/experiences/all")
            return res.data
        }
    })

    if(isLoading){
        return <div>Loading...</div>
    }

    if(isError){
        return <p>{error.message}</p>
    }

    return(
        <>
            <div className="flex justify-between items-end pb-4">
                <p className="font-extrabold text-4xl underline">Experiences</p> 
                {session?.user.role === "SENIOR" && <button className="font-extrabold text-xl px-2 py-1 border rounded-lg bg-navy text-cream hover:cursor-pointer hover:text-white" onClick={() => navigate("/experiences/new")}>+ Create</button>}  
            </div>
            {exps.length === 0 ? (
                <p className="text-center font-bold">No experiences added yet!</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {exps.map((exp: Experience) => (
                        <Card key={exp.blogId} onClick={() => navigate(`/experiences/${exp.blogId}`)} className="cursor-pointer">
                            <div>
                                <p className="font-bold text-xl pb-2">{exp.company}, {exp.role} - <span className={exp.status === "ACCEPTED" ? "text-success" : exp.status === "REJECTED" ? "text-danger" : "text-gray-500"}>{exp.status}</span></p>
                                <p className="whitespace-pre-wrap">{exp.content}</p>
                                <p className="text-sm text-right italic">-{exp.user.name}</p>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </>
    )
}
