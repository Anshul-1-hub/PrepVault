import { useQuery } from "@tanstack/react-query";
import { instance } from "../lib/api";
import { useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth";
import Card from "../components/Card";

type Resource = {
    resourceId: string,
    title: string,
    description: string,
    URL: string,
    domain: string
}

export default function ResourcesPage(){
    const navigate = useNavigate()
    const {data: session} = authClient.useSession()

    const {data: resos, isLoading, isError, error} = useQuery({
        queryKey: ["resources"],
        queryFn: async() => {
            const res = await instance.get("/api/resources/all")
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
                <p className="font-extrabold text-4xl underline">Resources</p>
                {(session?.user.role === "SENIOR" || session?.user.role === "ADMIN") && <button className="font-extrabold text-xl px-2 py-1 border rounded-lg bg-navy text-cream hover:cursor-pointer hover:text-white" onClick={() => navigate("/resources/new")}>+ Create</button>} 
            </div>
            {resos.length === 0 ? (
                <p>No resources added yet!</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {resos.map((reso: Resource) => (
                        <Card key={reso.resourceId} className="hover:shadow-none">
                            <div>
                                <p className="text-2xl font-extrabold">{reso.title}</p>
                                <p className="whitespace-pre-wrap">{reso.description}</p>
                                <p className="font-bold">For: {reso.domain}</p>
                                <a href={reso.URL} target="_blank" rel="noreferrer" className="text-link underline">Link</a>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </>
    )
}