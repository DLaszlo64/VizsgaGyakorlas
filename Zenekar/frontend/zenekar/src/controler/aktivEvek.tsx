import type { Zenekarok } from "../types/adatok";

interface ZenakarokPopUp{
    zenekarok:Zenekarok
    onBezaras: () => void
}

function EvekDarabolas(aktivevek: string): number {
    const reszek = aktivevek.split('-')

    const kezdoEv = parseInt(reszek[0], 10)

    const masodikResz = reszek[1]?.toLowerCase() || ""
    const vegEv = masodikResz.includes("napjaink") ? new Date().getFullYear() : parseInt(masodikResz, 10)



    return Math.max(0, vegEv - kezdoEv)
}


export default function aktivEvek({zenekarok, onBezaras}: ZenakarokPopUp){
    return(
        <div onClick={onBezaras}>
            <div onClick={(e) => e.stopPropagation()}>
            <h2>A(z) 127.0.0.1:5500 üzenete</h2>
            <p>A  {zenekarok.nev} {EvekDarabolas(zenekarok.aktiv_evek ?? "")} évig volt aktiv</p>
            <button onClick={onBezaras}>ok</button>
        </div>
        </div>
    )
}