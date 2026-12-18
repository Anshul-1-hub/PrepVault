import React, {useState} from "react";
import { useNavigate, Link } from "react-router-dom";
import { authClient } from "../lib/auth";
import Card from "../components/Card";

export default function SignupPage(){
    const navigate = useNavigate()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSignup = async(e: React.SyntheticEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        const {error} = await authClient.signUp.email({
            name,
            email,
            password
        })

        if(error){
            setError(error.message || "Something went wrong!")
            setLoading(false)
            return
        }

        navigate("/login")
    }

    return(
        <>
            <div className="flex items-center justify-center min-h-[calc(100dvh-5rem)]">
                <Card className="p-10 rounded-4xl! shadow-none!">
                    <h1 className="font-extrabold text-3xl text-center pb-6">Create your <span className="text-navy">PrepVault</span> account</h1>

                    <form onSubmit={handleSignup}>
                        <div>
                            <label></label>
                            <input type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                required
                                className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none"
                            />
                        </div>
                        <div>
                            <label></label>
                            <input type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none"
                            />
                        </div>
                        <div>
                            <label></label>
                            <input type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                required
                                className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-1 focus:ring-blue outline-none"
                            />
                        </div>

                        {error && <p className="text-center text-danger font-bold pb-3 text-xl">{error}</p>}

                        <div className="flex justify-center pb-4">
                            <button type="submit" disabled={loading} className="bg-navy rounded-sm px-2 py-1 font-bold text-cream hover:text-white hover:cursor-pointer active:bg-blue">
                                {loading ? "Signing Up..." : "Sign Up"}
                            </button>
                        </div>
                    </form>

                    <p className="text-center">Already have an account? <Link to="/login" className="font-bold text-navy underline">Login</Link></p>
                </Card>
            </div>
        </>
    )
}