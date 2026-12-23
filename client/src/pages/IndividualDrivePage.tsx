import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { instance } from "../lib/api";
import { authClient } from "../lib/auth";
import Card from "../components/Card";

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
        return <p className="text-center mt-10 text-greyed">Loading...</p>
    }

    if(isError){
        return <p className="text-center mt-10 text-danger">{error.message}</p>
    }

    if(!drive){
        return <p className="text-center mt-10 text-blue">Drive not found!</p>
    }

    return(
    <Card className="shadow-none!">
        <p className="text-2xl font-extrabold">{drive.company} - {drive.role}</p>
        <p className="text-greyed mb-4">{drive.offertype}</p>

        <div className="flex flex-col gap-2">
            <p><strong>Location: </strong>{drive.location}</p>
            <p><strong>Branches: </strong>{drive.branch.join(", ")}</p>
            <p><strong>Starts: </strong>{new Date(drive.dateStart).toLocaleDateString()}</p>
            <p><strong>Ends: </strong>{new Date(drive.dateEnd).toLocaleDateString()}</p>
            {drive.criteria && <p><strong>Criteria: </strong>{drive.criteria} CGPA</p>}
            {drive.stipend && <p><strong>Stipend: </strong>₹{Number(drive.stipend).toLocaleString("en-IN")}</p>}
            {drive.salary && <p><strong>Package: </strong>₹{Number(drive.salary).toLocaleString("en-IN")}</p>}
        </div>

        {session?.user.role === "STUDENT" && (
            <button
                onClick={handleApply}
                className="mt-6 bg-navy rounded-sm px-4 py-2 font-bold text-cream hover:text-white hover:cursor-pointer active:bg-blue"
            >
                Apply
            </button>
        )}
        {message && (
            <p className={`mt-3 ${message === "Applied!" ? "text-success" : "text-danger"}`}>{message}</p>
        )}
    </Card>
)
}