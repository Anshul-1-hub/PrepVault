import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import React, {useState} from "react";
import Card from "../components/Card";
import { instance } from "../lib/api";

export default function CreateResourcePage(){
    const navigate = useNavigate()
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [URL, setURL] = useState("")
    const [domain, setDomain] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const queryClient = useQueryClient()

    const handleCreate = async(e: React.SyntheticEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        try{
            await instance.post("/api/resources/create", {title, description, URL, domain})
            queryClient.invalidateQueries({queryKey: ["resources"]})
            navigate("/resources")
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
            <p className="font-extrabold text-4xl pb-4 underline">Create a Resource.</p>
            <Card>
                <form onSubmit={handleCreate}>
                    <div>
                        <label>Title:</label>
                        <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Write the title..."
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Write the description of the resource:</label>
                        <textarea value={description} rows={15} cols={50} placeholder="Write the description here..." className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2 resize-none" required onChange={(e) => setDescription(e.target.value)}></textarea>
                    </div>

                    <div>
                        <label>Domain:</label>
                        <input 
                        type="text" 
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        placeholder="Write the domain of the resource..."
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>URL:</label>
                        <input 
                        type="url" 
                        value={URL}
                        onChange={(e) => setURL(e.target.value)}
                        placeholder="Paste the URL to the resource..."
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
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