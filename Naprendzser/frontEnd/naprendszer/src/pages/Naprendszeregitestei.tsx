import { useEffect, useState } from "react";
import {  NavLink } from "react-router-dom";
import EgitestKartya from "../controllers/EgitestKartya";


export default function Egitestek() {
    const [egitestek, setEgitestek] = useState<any[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)


    useEffect(() => {
      fetch("http://localhost:3000/tipus").then((response) =>{
        if (!response.ok) {
          throw new Error("Hiba történt a le kérdezéskor")
        }
        return response.json()
      })
      .then((data) =>{
        setEgitestek(data)
        setLoading(false)
      })
      .catch((err: Error) =>{
        setError(err.message)
        setLoading(false)
      })
    }, [])
    return(
      <div className="page-container">
          <div className="content-card">
              <div className="page-header-row">
                  <h2>a naprendszer {!loading && !error && `(${egitestek.length} db)`}</h2>
                  <NavLink to="/uj-egitest" className="space-btn small-btn">
                    + Új égitest feltöltése
                  </NavLink>
              </div>
               {loading && <p className="placeholder-text">Adatok betöltése az adatbásisbol...</p>}
               {error && <p className="error-msg">Nem sikerült kapcsolodni a szerverhez</p>}
               {!loading && !error && egitestek.length > 0 && (
                <div className="egitest-grid">
                {egitestek.map((egitest) => (
                  <EgitestKartya key={egitest.id} egitest={egitest} />
                ))}
              </div>
               )}
          </div>
      </div>
    )
  }