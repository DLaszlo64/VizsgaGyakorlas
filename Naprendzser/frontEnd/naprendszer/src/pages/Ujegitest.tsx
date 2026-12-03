import React, { useState } from "react";

export default function UjEgites(){
    const [nev, setNev] = useState("")
    const [tipus, setTipus] = useState("")
    const [tomeg, setTomeg] = useState("")
    const [egyenlitori_sugar, setEgyenlitori_sugar] = useState("")
    const [holdak_szama, setHoldak_szama] = useState("")
    const [nap_tavolsag, setNap_tavolsag] = useState("")
    const [fold_tavolsag, setFold_tavolsag] = useState("")
    const [leiras, setLeiras] = useState("")
    const [url, setURL] = useState("")
    const [uzenet, setUzenet] = useState("")

    const handleSubmit = (e: React.FormEvent) =>{
        e.preventDefault()
        setUzenet(`Készen áll a mentésre: ${nev} (${tipus})`)
        setNev("")
        setTipus("")
        setTomeg("")
        setHoldak_szama("")
        setFold_tavolsag("")
        setLeiras("")
        setURL("")
        setUzenet("")
        setNap_tavolsag("");
        setLeiras("")
    }

    return(
        <div className="page-container">
            <div className="content-card">
                <h2>Új égitest feltöltése</h2>

                <form onSubmit={handleSubmit} className="space-form">
                <input
            type="text"
            placeholder="Égitest neve (pl. Mars)"
            value={nev}
            onChange={(e) => setNev(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Típusa (pl. Kőzetbolygó)"
            value={tipus}
            onChange={(e) => setTipus(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Távolság a Naptól (millió km)"
            value={fold_tavolsag}
            onChange={(e) => setFold_tavolsag(e.target.value)}
          />
          <input
            type="number"
            placeholder="Tömege (T)"
            value={tomeg}
            onChange={(e) => setTomeg(e.target.value)}
          />
          <input
            type="number"
            placeholder="Egyenlito-sugar (KM)"
            value={egyenlitori_sugar}
            onChange={(e) => setEgyenlitori_sugar(e.target.value)}
          />
          <input
            type="number"
            placeholder="Holdak száma (db)"
            value={holdak_szama}
            onChange={(e) => setHoldak_szama(e.target.value)}
          />
          <input
            type="number"
            placeholder="Nap távolság (millió km)"
            value={nap_tavolsag}
            onChange={(e) => setNap_tavolsag(e.target.value)}
          />
          <input
            type="text"
            placeholder="url "
            value={url}
            onChange={(e) => setURL(e.target.value)}
          />
          <input
            type="test"
            placeholder="Üzenet"
            value={uzenet}
            onChange={(e) => setUzenet(e.target.value)}
          />
          <textarea
            placeholder="Rövid leírás..."
            rows={3}
            value={leiras}
            onChange={(e) => setLeiras(e.target.value)}
          />
          <button type="submit" className="space-btn">
            Égitest rögzítése
          </button>
                </form>
            </div>
        </div>
    )

}