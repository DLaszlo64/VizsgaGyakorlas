import { useState } from "react"
import type {Zenekarok} from "../types/adatok"
import AktivEvek from "./aktivEvek"

interface ZenekarokKartyaProps{
    zenekarok:Zenekarok
}

export default function ZenekarokKartya({zenekarok} : ZenekarokKartyaProps){
    const [nyitva, setNyitva] = useState(false)
    return(
        <div>
            <h3>#{zenekarok.nev} - {zenekarok.id}</h3>
            <p>Szarmazási helye: {zenekarok.orszag}, {zenekarok.varos}</p>
            <p>Aktiv évek: {zenekarok.aktiv_evek}</p>
            <p>Tagok:{zenekarok.tagok}</p>
            <p>Legsikeresebb album:{zenekarok.legsikeresebb_album}</p>
            <img src={`${zenekarok.kep_url}`} alt="" />
            <button onClick={()=> setNyitva(true)}>Aktiv évek száma</button>
            {nyitva && (<AktivEvek zenekarok={zenekarok} onBezaras={()=> setNyitva(false)}/>)}
        </div>
    )
}

