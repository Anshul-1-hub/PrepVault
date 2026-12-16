import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authClient } from "../lib/auth";
import Card from "../components/Card";

export default function LoginPage(){
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleLogin = async(e: React.SyntheticEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        const {error} = await authClient.signIn.email({
            email, 
            password
        })

        if(error){
            setError(error.message || "Something went wrong.")
            setLoading(false)
            return
        }

        navigate("/dashboard")
    }

    return (
        <>
            <div className="flex items-center justify-center min-h-[calc(100dvh-5rem)]">
                <Card className="p-10 rounded-4xl! shadow-none!">
                    <h1 className=" text-4xl text-center font-extrabold text-navy pb-3">Welcome Back!</h1>
                    <p className="font-bold text-2xl pb-4">Sign in to your <span className="text-navy">PrepVault</span> account</p>

                    <form onSubmit={handleLogin}>
                        <div>
                            <label></label>
                            <input
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-2 focus:ring-blue outline-none"
                                required
                            />
                        </div>

                        <div>
                            <label></label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                className="w-full border-2 rounded-lg p-2 mb-4 border-navy focus:ring-2 focus:ring-blue outline-none"
                                required
                            />
                        </div>

                        {error && <p className="text-center text-danger font-bold pb-3 text-xl">{error}!</p>}

                        <div className="flex justify-center pb-4">
                            <button type="submit" disabled={loading} className="bg-navy rounded-sm px-2 py-1 font-bold text-cream hover:text-white hover:cursor-pointer active:bg-blue">
                                {loading ? "Signing in..." : "Sign in"}
                            </button>
                        </div>
                    </form>

                    <p className="text-center">Don't have an account? <Link to="/signup" className="font-bold text-navy underline">Sign up</Link></p>
                </Card>
            </div>
        </>
    )
}