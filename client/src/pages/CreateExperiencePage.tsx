import { useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import React, { useState } from "react"
import Card from "../components/Card"
import { instance } from "../lib/api"

export default function CreateExperiencePage(){
    const navigate = useNavigate()
    const [company, setCompany] = useState("")
    const [role, setRole] = useState("")
    const [status, setStatus] = useState("")
    const [content, setContent] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const queryClient = useQueryClient()

    const handleCreate = async(e: React.SyntheticEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        try{
            await instance.post("/api/experiences/create", {company, role, status, content})
            queryClient.invalidateQueries({queryKey: ["experiences"]})
            navigate("/experiences")
        }

        catch(err: any){
            setError(err.response?.data?.message || "Something went wrong!")
        }

        finally{
            setLoading(false)
        }
    }

    return(
        <>
            <p className="font-extrabold text-4xl pb-4 underline">Write your blog.</p>
            <Card className="hover:shadow-none">
                <form onSubmit={handleCreate}>
                    <div>
                        <label>Write the company which the blog is related to:</label>
                        <input 
                        type="text" 
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Enter company name..."
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Mention the role which you were aspiring during the process:</label>
                        <input 
                        type="text" 
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="Enter the role..."
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Your current status in the recruitment process for this company:</label>
                        <br />
                        <select value={status} id="statuses" className="hover:cursor-pointer border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2" required onChange={(e) => setStatus(e.target.value)}>
                            <option value="" disabled>Select status</option>
                            <option value="ACCEPTED">Accepted</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </div>

                    <div>
                        <label>Tell about the experiences, the obstacles, the learnings throughout the process:</label>
                        <textarea value={content} rows={15} cols={50} placeholder="Write the blog content here..." className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2 resize-none" required onChange={(e) => setContent(e.target.value)}></textarea>
                    </div>

                    {error && <p className="text-danger font-bold pb-3">{error}</p>}

                    <div className="flex justify-end">
                        <button type="submit" className="bg-navy rounded-sm px-3 py-1 font-bold text-cream hover:text-white hover:cursor-pointer active:bg-blue" disabled={loading}>Submit</button>
                    </div>
                </form>
            </Card>
        </>
    )
}