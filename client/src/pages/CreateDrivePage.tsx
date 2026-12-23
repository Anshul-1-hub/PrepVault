import { useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import React, {useState} from "react"
import Card from "../components/Card"
import { instance } from "../lib/api"

const BRANCHES = ["CSE", "IT", "ECE", "EEE", "ME", "CE"]

export default function CreateDrivePage(){
    const navigate = useNavigate()
    const [company, setCompany] = useState("")
    const [offertype, setOffertype] = useState("")
    const [role, setRole] = useState("")
    const [dateStart, setDateStart] = useState("")
    const [dateEnd, setDateEnd] = useState("")
    const [criteria, setCriteria] = useState("")
    const [stipend, setStipend] = useState("")
    const [salary, setSalary] = useState("")
    const [branch, setBranch] = useState<string[]>([])
    const [location, setLocation] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    function toggleBranch(b: string){
        setBranch(prev => prev.includes(b) ? prev.filter(x => x!== b) : [...prev, b])
    }

    const queryClient = useQueryClient()

    const handleCreate = async(e: React.SyntheticEvent) => {
        e.preventDefault()
        setError("")

        if(branch.length === 0){
            setError("Select at least one branch.")
            return
        }

        setLoading(true)

        try{
            await instance.post("/api/drives/create", {
                company,
                offertype,
                role,
                dateStart: new Date(dateStart).toISOString(),
                dateEnd: new Date(dateEnd).toISOString(),
                criteria: criteria ? Number(criteria) : undefined,
                stipend: stipend ? Number(stipend) : undefined,
                salary: salary ? Number(salary) : undefined,
                branch,
                location
            })
            queryClient.invalidateQueries({queryKey: ["drives"]})
            navigate("/drives")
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
            <p className="font-extrabold text-4xl pb-4 underline">Create a Drive.</p>
            <Card className="hover:cursor-default!">
                <form onSubmit={handleCreate}>
                    <div>
                        <label>Company:</label>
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
                        <label>Mention the offer type the company is providing:</label>
                        <br />
                        <select value={offertype} id="offertypes" className="hover:cursor-pointer border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2" required onChange={(e) => setOffertype(e.target.value)}>
                            <option value="" disabled>Select Type</option>
                            <option value="Placement">Placement</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>

                    <div>
                        <label>Role/roles for which the company is recruiting:</label>
                        <input 
                        type="text" 
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="Mention the role..."
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Registration start Date:</label>
                        <input 
                        type="date" 
                        value={dateStart}
                        onChange={(e) => setDateStart(e.target.value)}
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Registration end Date:</label>
                        <input 
                        type="date" 
                        value={dateEnd}
                        onChange={(e) => setDateEnd(e.target.value)}
                        required
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Criteria(CGPA, if any):</label>
                        <input 
                        type="number" 
                        step="any"
                        value={criteria}
                        onChange={(e) => setCriteria(e.target.value)}
                        placeholder="Mention the criteria required for the process..."
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Stipend(if internship):</label>
                        <input 
                        type="number" 
                        value={stipend}
                        onChange={(e) => setStipend(e.target.value)}
                        placeholder="Mention the stipend..."
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Salary(if placement):</label>
                        <input 
                        type="number" 
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                        placeholder="Mention the salary..."
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    <div>
                        <label>Eligible Branches:</label>
                        <div className="mb-4">
                            {BRANCHES.map(b => (
                                <label key={b} className="mr-4">
                                    <input type="checkbox" checked={branch.includes(b)} onChange={() => toggleBranch(b)} className="hover:cursor-pointer"/> {b}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label>Location:</label>
                        <input 
                        type="text" 
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Mention the location..."
                        className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none mt-2"
                        />
                    </div>

                    {error && <p className="text-danger font-bold pb-3">{error}</p>}

                    <div className="flex justify-end">
                        <button type="submit" disabled={loading}
                            className="bg-navy rounded-sm px-3 py-1 font-bold text-cream hover:text-white hover:cursor-pointer active:bg-blue">
                            Submit
                        </button>
                    </div>
                </form>
            </Card>
        </>
    )
}