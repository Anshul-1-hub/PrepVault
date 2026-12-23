import { Link } from "react-router-dom"

export default function LandingPage(){
    return(
        <div className="text-center mt-24">
            <h1 className="text-5xl font-extrabold text-navy">PrepVault</h1>
            <p className="mt-4 text-lg">
                Interview experiences, questions, resources and placement drives, all in one place.
            </p>
            <div className="mt-8 flex justify-center gap-6">
                <Link to="/signup" className="bg-navy rounded-sm px-6 py-2 font-bold text-cream hover:text-white">
                    Sign Up
                </Link>
                <Link to="/login" className="border-2 border-navy rounded-sm px-6 py-2 font-bold text-navy hover:bg-navy hover:text-cream">
                    Log In
                </Link>
            </div>
        </div>
    )
}