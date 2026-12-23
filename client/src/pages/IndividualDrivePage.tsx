import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { instance } from "../lib/api";
import { authClient } from "../lib/auth";

type IndDrive = {
    id: string,
    company: string,
    offertype: string,
    role: string,
    dateStart: string,
    dateEnd: string,
    criteria: string | null,
    stipend: string | null,
    salary: string | null,
    branch: string[],
    location: string
}

export default function IndividualDrivePage(){
    const {driveId} = useParams()
    const queryClient = useQueryClient()
    const [message, setMessage] = useState("")
    const {data: session} = authClient.useSession()

    const {data: drive, isLoading, isError, error} = useQuery<IndDrive>({
        queryKey: ["drive", driveId],
        queryFn: async() => {
            const res = await instance.get(`/api/drives/${driveId}`)
            return res.data
        }
    })

    async function handleApply(){
        try{
            await instance.post(`/api/applications/create/${driveId}`)
            setMessage("Applied!")
            queryClient.invalidateQueries({queryKey: ["applications"]})
        }

        catch(err: any){
            setMessage(err.response?.data?.message || "Something went wrong!")
        }
    }

    if(isLoading){
        return <p>Loading...</p>
    }

    if(isError){
        return <p>{error.message}</p>
    }

    if(!drive){
        return <p>Drive not found!</p>
    }

    return(
        <>
            <p>{drive.company}</p>
            <p>{drive.role}</p>
            <p>{drive.offertype}</p>
            <p>{new Date(drive.dateStart).toLocaleDateString()}</p>
            <p>{new Date(drive.dateEnd).toLocaleDateString()}</p>
            {drive.criteria && <p>Criteria: {drive.criteria}</p>}
            {drive.stipend && <p>Stipend: {drive.stipend}</p>}
            {drive.salary && <p>Package: {drive.salary}</p>}
            <p>Branches: {drive.branch.join(", ")}</p>
            <p>Location: {drive.location}</p>

            {session?.user.role === "STUDENT" && <button onClick={handleApply} style={{cursor: "pointer"}}>Apply</button>}
            <p>{message}</p>
        </>
    )
}