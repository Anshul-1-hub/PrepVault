import type { ReactNode } from "react";

type CardProps = {
    children: ReactNode,
    onClick?: () => void,
    className?: string
}

export default function Card({children, onClick, className=""}: CardProps){
    return(
        <div onClick={onClick} className={`bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md ${className}`}>
            {children}
        </div>
    )
}