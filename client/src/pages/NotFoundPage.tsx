import { Link } from "react-router-dom"

export default function NotFoundPage(){
    return(
        <div className="text-center mt-24">
            <h1 className="text-5xl font-extrabold text-navy">404</h1>
            <p className="mt-4 text-greyed">This page doesn't exist.</p>
            <Link to="/dashboard" className="inline-block mt-6 bg-navy rounded-sm px-6 py-2 font-bold text-cream hover:text-white">
                Go home
            </Link>
        </div>
    )
}