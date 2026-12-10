import { useQuery } from "@tanstack/react-query";
import { instance } from "../lib/api";

type Resource = {
    resourceId: string,
    title: string,
    description: string,
    URL: string,
    domain: string
}

export default function ResourcesPage(){
    const {data: resos, isLoading, isError, error} = useQuery({
        queryKey: ["resources"],
        queryFn: async() => {
            const res = await instance.get("/api/resources/all")
            return res.data
        }
    })

    if(isLoading){
        return <div>Loading...</div>
    }

    if(isError){
        return <p>{error.message}</p>
    }

    return(
        <>
            <p>Resources</p>
            {resos.length === 0 ? (
                <p>No resources added yet!</p>
            ) : (
                resos.map((reso: Resource) => (
                    <div key={reso.resourceId}>
                        <p>{reso.title}</p>
                        <p>{reso.description}</p>
                        <p>{reso.domain}</p>
                        <a href={reso.URL} target="_blank" rel="noreferrer">Link</a>
                    </div>
                ))
            )}
        </>
    )
}