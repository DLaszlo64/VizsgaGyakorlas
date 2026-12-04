import { useEffect, useState } from "react";
import { data, NavLink } from "react-router-dom";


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
                    {egitestek.map((egitest) =>(
                      <div key={egitest.id} className="egitest-item">
                          <div>
                            <h3>#{egitest.bolygo_id} - {egitest.neve}</h3>
                            {egitest.tipus && (<span className="egitest-badge">{egitest.neve}</span>)}
                          </div>
                          {egitest.fold_tavolsag !== undefined && (
                            <p className="egitest-meta"><strong>Távolság a Naptól:</strong>{egitest.napTavolsag} millio km</p>
                          )}
                          {egitest.leiras && (<p className="egitest-desc">{egitest.leiras}</p>)}
                          <img src={egitest.url} alt="" width={100} height={100} />
                      </div>
                    ))}
                </div>
               )}
          </div>
      </div>
    )
  }