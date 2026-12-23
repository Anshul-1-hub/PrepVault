import { useQueryClient, useQuery } from "@tanstack/react-query";
import { instance } from "../lib/api";
import { useParams } from "react-router-dom";
import { useState } from "react";
import Card from "../components/Card";

// type Experience = {
//     blogId: string,
//     user: {
//         name: string,
//     },
//     company: string,
//     role: string,
//     status: string,
//     content: string
// }

type Comment = {
    commentId: string,
    user: {
        name: string,
    },
    content: string,
    createdAt: string
}

export default function IndividualExperiencePage(){
    const {blogId} = useParams()
    const queryClient = useQueryClient()

    const [comment, setComment] = useState("")

    const {data: exp, isLoading, isError, error} = useQuery({
        queryKey: ["indExperience", blogId],
        queryFn: async() => {
            const res = await instance.get(`/api/experiences/${blogId}`)
            return res.data
        }
    })

    const {data: comments, isLoading: isLoading2, isError: isError2, error: error2} = useQuery({
        queryKey: ["comments", blogId],
        queryFn: async() => {
            const res = await instance.get(`/api/experiences/${blogId}/comments/all`)
            return res.data
        }
    })

    if(isLoading || isLoading2){
        return <div>Loading...</div>
    }

    if(isError){
        return <p>{error.message}</p>
    }

    if(isError2){
        return <p>{error2.message}</p>
    }

    const handlePost = async() => {
        if(!comment.trim()) return
        await instance.post(`/api/experiences/${blogId}/comments/create`, {
            content: comment
        })
        setComment("")
        queryClient.invalidateQueries({queryKey: ["comments", blogId], exact: true})
    }

    return(
        <>
            <Card className="">
                <p className="font-bold text-xl pb-2">{exp.company}, {exp.role} - <span className={exp.status === "ACCEPTED" ? "text-success" : exp.status === "REJECTED" ? "text-danger" : "text-gray-500"}>{exp.status}</span></p>
                <p className="whitespace-pre-wrap">{exp.content}</p>
            </Card>



            <div className="p-4">
                <label className="font-bold">Post a Comment</label>
                <br />
                <input type="text" 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                />
                <div className="flex justify-end">
                    <button onClick={handlePost} className="bg-navy rounded-sm px-3 py-1 font-bold text-cream hover:text-white hover:cursor-pointer active:bg-blue">Post</button>
                </div>
            </div>

            {comments.length === 0 ? (
                <p className="text-center text-greyed">No comments yet!</p>
            ): (
                comments.map((c: Comment) => (
                    <Card key={c.commentId} className="mb-4 hover:shadow-none">
                        <div>
                            <p className="font-bold">{c.user.name}</p>
                            <p>{c.content}</p>
                            <p className="text-right italic">-{new Date(c.createdAt).toLocaleDateString()}</p>
                        </div>
                    </Card>
                ))
            )}
        </>
    )
}