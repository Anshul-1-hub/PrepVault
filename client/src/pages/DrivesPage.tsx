import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { instance } from "../lib/api";
import { authClient } from "../lib/auth";
import Card from "../components/Card";

type Drive = {
    id: string,
    company: string,
    offertype: string,
    role: string,
    dateStart: string,
    dateEnd: string,
    criteria: string | null,
    stipend: string | null,
    salary: string | null
}

export default function DrivesPage(){
    const navigate = useNavigate()
    const {data: session} = authClient.useSession()

    const {data: drs, isLoading, isError, error} = useQuery({
        queryKey: ["drives"],
        queryFn: async() => {
            const res = await instance.get("/api/drives/all")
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
                <p className="font-extrabold text-4xl underline">Drives</p>
                {(session?.user.role === "ADMIN") && <button className="font-extrabold text-xl px-2 py-1 border rounded-lg bg-navy text-cream hover:cursor-pointer hover:text-white" onClick={() => navigate("/drives/new")}>+ Create</button>} 
            </div>  
            
            {drs.length === 0 ? (
                <p>No drives available for now!</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {drs.map((dr: Drive) => (
                        <Card key={dr.id}>
                            <div onClick={() => navigate(`/drives/${dr.id}`)} className="cursor-pointer">
                                <p className="text-4xl font-extrabold pb-4">{dr.company}</p>
                                <p><span className="font-bold">Type:</span> {dr.offertype}</p>
                                <p><span className="font-bold">Role:</span> {dr.role}</p>
                                <p><span className="font-bold">Registration Start : </span>{new Date(dr.dateStart).toLocaleDateString("en-IN")}</p>
                                <p><span className="font-bold">Registration End : </span>{new Date(dr.dateEnd).toLocaleDateString("en-IN")}</p>
                                {dr.criteria && <p><span className="font-bold">Criteria : </span>{dr.criteria} CGPA</p>}
                                {dr.stipend && <p><span className="font-bold">Stipend: </span>₹{dr.stipend}</p>}
                                {dr.salary && <p><span className="font-bold">Package: </span>₹{Number(dr.salary).toLocaleString("en-IN")}</p>}
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </>
    )
}