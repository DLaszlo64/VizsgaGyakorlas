import { useEffect,useState } from "react";
import { data, NavLink } from "react-router-dom";
import ZenekarokKartya from "../controler/kartyak";

export default function NagyCsapatok(){
    const [zenekarok, setZenekarok] = useState<any[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)


    useEffect(()=>{
        fetch("http://localhost:3000/zenekar").then((response)=>{
            if (!response.ok) {
                throw new Error("hiba történt a le kérdezéskor")
            }
            return response.json()
        })
        .then((data) =>{
            setZenekarok(data)
            setLoading(false)
        })
        .catch((err: Error) =>{
            setError(err.message)
            setLoading(false)
        })
    }, [])

    return(
        <div>
            <div>
                <h2>A Rock and Roll nagyjai</h2>
            </div>

            {loading && <p>Adatok betöltése az adatbásisbol...</p>}
            {error && <p>Nem sikerült kapcsolodni a szerverhez</p>}

            {!loading && !error && zenekarok.length > 0 &&(
                <div>
                    {zenekarok.map((zenekar)=>(
                        <ZenekarokKartya key={zenekar.id} zenekarok={zenekar}/>
                    ))}
                </div>
            )}
        </div>
    )
}