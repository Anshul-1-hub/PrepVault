import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import React, {useState} from "react";
import Card from "../components/Card";
import { instance } from "../lib/api";

export default function CreateQuestionPage(){
    const navigate = useNavigate()
    const [company, setCompany] = useState("")
    const [role, setRole] = useState("")
    const [difficulty, setDifficulty] = useState("")
    const [topic, setTopic] = useState("")
    const [question, setQuestion] = useState("")
    const [round, setRound] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const queryClient = useQueryClient()

    const handleCreate = async(e: React.SyntheticEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        try{
            await instance.post("/api/questions/create", {company, role, difficulty, topic, question, round})
            queryClient.invalidateQueries({queryKey: ["questions"]})
            navigate("/questions")
        }

        catch(err:any){
            setError(err.response?.data?.message || "Something went wrong!")
        }

        finally{
            setLoading(false)
        }
    }

    return(
        <>
            <p className="font-extrabold text-4xl pb-4 underline">Create a Question.</p>
            <Card className="hover:shadow-none">
                <form onSubmit={handleCreate}>
                    <div>
                        <label>Write the company in which the question was asked.</label>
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
                        <label>Mention the role during which the question was asked.</label>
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
                        <label>Tell about the question difficulty.</label>
                        <br />
                        <select value={difficulty} id="difficulties" className="hover:cursor-pointer border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2" required onChange={(e) => setDifficulty(e.target.value)}>
                            <option value="" disabled>Select difficulty</option>
                            <option value="EASY">Easy</option>
                            <option value="MODERATE">Medium</option>
                            <option value="HARD">Hard</option>
                        </select>
                    </div>

                    <div>
                        <label>Mention the field/topic of the question.</label>
                        <input 
                        type="text" 
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Enter the topic..."
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Tell about when the question was asked in the complete process.</label>
                        <input 
                        type="text" 
                        value={round}
                        onChange={(e) => setRound(e.target.value)}
                        placeholder="Enter the time when the question was asked..."
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Write the question:</label>
                        <textarea value={question} rows={15} cols={50} placeholder="Write the question here..." className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2 resize-none" required onChange={(e) => setQuestion(e.target.value)}></textarea>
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