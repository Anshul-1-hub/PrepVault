import { useNavigate } from "react-router-dom"
import { authClient } from "../lib/auth"
import { useQuery } from "@tanstack/react-query"
import { instance } from "../lib/api"
import Card from "../components/Card"

type Application = {
    applicationId: string,
    status: string,
    drive: {
        company: string,
        offertype: string,
        role: string
    }
}

type Experience = {
    blogId: string,
    company: string,
    role: string,
    status: string,
    content: string,
    createdAt: string
}

export default function DashboardPage(){
    const navigate = useNavigate()
    const {data: session, isPending} = authClient.useSession()

    const {data: apps, isLoading, isError, error} = useQuery({
        queryKey: ["applications"],
        queryFn: async() => {
            const res = await instance.get("/api/applications/all")
            return res.data
        }
    })

    const {data: exps, isLoading: l2, isError: ie2, error: e} = useQuery({
        queryKey: ["myExperiences"],
        queryFn: async() => {
            const res = await instance.get("/api/experiences/my")
            return res.data
        }
    })

    if(isPending){
        return <div className="text-center">Loading...</div>
    }

    if(!session){
        navigate("/login")
        return
    }

    if(isLoading || l2){
        return <div className="text-center">Loading...</div>
    }

    if(isError){
        return <p className="text-center">{error.message}</p>
    }

    if(ie2){
        return <p className="text-center">{e.message}</p>
    }

    return(
        <>
            <p className="mb-2 text-3xl font-extrabold underline">Profile</p>
            <Card className="!hover:cursor-default shadow-none!">
                <p><strong>Name : </strong>{session.user.name}</p>
                <p><strong>Email : </strong>{session.user.email}</p>
                <p><strong>Role : </strong>{session.user.role}</p>
            </Card>

            {session.user.role === "STUDENT" && (
                <>
                <p className="mb-2 mt-10 text-3xl font-extrabold underline">My Applications:</p>

                {apps.length === 0 ? (
                    <p className="mt-6 text-greyed">No applications found.</p>
                ) : (
                    <div className="flex flex-col gap-6">
                        {apps.map((a: Application) => (
                            <Card key={a.applicationId} className="shadow-none!">
                                <p className="font-bold">{a.drive.company} - {a.drive.role}</p>
                                <p>Offer: {a.drive.offertype}</p>
                                <p>STATUS: {a.status}</p>
                            </Card>
                        ))}
                    </div>
                )
                }
                </>
            )}

            {session.user.role === "SENIOR" && (
                <>
                <p className="mb-2 mt-10 text-3xl font-extrabold underline">My Blogs:</p>
                {exps.length === 0 ? (
                    <p className="mt-6 text-greyed">You haven't created any blogs yet!</p>
                ) : (
                    <div className="flex flex-col gap-6">
                    {exps.map((exp: Experience) => (
                            <Card key={exp.blogId} onClick={() => navigate(`/experiences/${exp.blogId}`)} className="cursor-pointer">
                                <p>{exp.company} - {exp.role}</p>
                                <p>{exp.status}</p>
                                <p>{exp.content}</p>
                                <p>-{new Date(exp.createdAt).toLocaleDateString()}</p>
                            </Card>
                    ))}
                    </div>
                )}
                </>
            )}
        </>
    )
}