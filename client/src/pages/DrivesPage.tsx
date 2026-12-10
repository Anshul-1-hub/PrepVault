import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { instance } from "../lib/api";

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
            <p>Drives</p>
            {drs.length === 0 ? (
                <p>No drives available for now!</p>
            ) : (
                drs.map((dr: Drive) => (
                    <div key={dr.id} onClick={() => navigate(`/drives/${dr.id}`)} style={{cursor: "pointer"}}>
                        <p>{dr.company}</p>
                        <p>{dr.offertype}</p>
                        <p>{dr.role}</p>
                        <p>{new Date(dr.dateStart).toLocaleDateString()}</p>
                        <p>{new Date(dr.dateEnd).toLocaleDateString()}</p>
                        {dr.criteria && <p>Criteria: {dr.criteria}</p>}
                        {dr.stipend && <p>Stipend: {dr.stipend}</p>}
                        {dr.salary && <p>Package: {dr.salary}</p>}
                    </div>
                ))
            )}
        </>
    )
}