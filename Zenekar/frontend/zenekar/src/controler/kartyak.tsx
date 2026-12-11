import type {Zenekarok} from "../types/adatok"

interface ZenekarokKartyaProps{
    zenekarok:Zenekarok
}

export default function ZenekarokKartya({zenekarok} : ZenekarokKartyaProps){
    return(
        <div>
            <h3>#{zenekarok.nev} - {zenekarok.id}</h3>
            <p>Szarmazási helye: {zenekarok.orszag}, {zenekarok.varos}</p>
            <p>Aktiv évek: {zenekarok.aktiv_evek}</p>
            <p>Tagok:{zenekarok.tagok}</p>
            <p>Legsikeresebb album:{zenekarok.legsikeresebb_album}</p>
            <img src={`${zenekarok.kep_url}`} alt="" />
            <button>Aktiv évek száma</button>
        </div>
    )
}

