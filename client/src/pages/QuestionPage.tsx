import { useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth";
import { useQuery } from "@tanstack/react-query";
import { instance } from "../lib/api";
import Card from "../components/Card";

type Question = {
    questionId: string,
    user:{
        name: string,
    },
    company: string,
    role: string,
    difficulty: string,
    topic: string,
    question: string,
    round: string
}

export default function QuestionPage(){
    const navigate = useNavigate()
    const {data: session} = authClient.useSession()

    const {data: qs, isLoading, isError, error} = useQuery({
        queryKey: ["questions"],
        queryFn: async() => {
            const res = await instance.get("/api/questions/all")
            return res.data
        }
    })

    if(isLoading){
        return <div>Loading...</div>
    }

    if(isError){
        return <div>{error.message}</div>
    }

    return(
        <>
            <div className="flex justify-between items-end pb-4">
                <p className="font-extrabold text-4xl underline">Questions</p>
                {(session?.user.role === "SENIOR" || session?.user.role === "ADMIN") && <button className="font-extrabold text-xl px-2 py-1 border rounded-lg bg-navy text-cream hover:cursor-pointer hover:text-white" onClick={() => navigate("/questions/new")}>+ Create</button>} 
            </div>

            {qs.length === 0 ? (
                <p className="text-center font-bold">No question added yet!</p>
            ) : (
                <div className="flex flex-col gap-4">
                {qs.map((q: Question) => (
                    <Card key={q.questionId} className="cursor-default hover:shadow-none">
                        <div>
                            <p className="text-xl whitespace-pre-wrap pb-10">{q.question}</p>
                            <p className="text-sm"><span className="font-bold">Company:</span> {q.company}</p>
                            <p className="text-sm"><span className="font-bold">Role:</span> {q.role}</p>
                            <p className="text-sm"><span className="font-bold">Round:</span> {q.round}</p>
                            <p className="text-sm font-bold">{q.topic} - <span className={q.difficulty === "HARD" ? "text-danger" : q.difficulty === "MODERATE" ? "text-moderate" : "text-success"}>{q.difficulty}</span></p>
                            <p className="text-sm text-right italic">-{q.user.name}</p>
                        </div>
                    </Card>
                ))}
                </div>
            )}
        </>
    )
}