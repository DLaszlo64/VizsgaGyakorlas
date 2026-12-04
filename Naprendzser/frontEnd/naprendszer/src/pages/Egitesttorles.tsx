import { useEffect, useState } from "react";
import { data, NavLink } from "react-router-dom";


export default function EgitestTorlese() {
  const [deleteId, setDeleteId] = useState('');
  const [uzenet, setUzenet] = useState('');
  const [hiba, setHiba] = useState('')
  const [loading, setLoading] = useState(false)

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    setUzenet('')
    setHiba('')
    if (!deleteId.trim()) {
      setHiba("Kérlek, add meg a törlendö égitest id-ját")
      return
    }
    setLoading(true)

    try{
      const response = await fetch("http://localhost:3000/torles", {
        method: "DELETE",
        headers:{
          "Content-Type": "application/json",
        },
        body: JSON.stringify({id: Number(deleteId.trim())}),
      })
      if (response.status === 404) {
        throw new Error(`Nem található égitest ezzel az ID-vel: #${deleteId}`)
      }

      if (!response.ok) {
        throw new Error("Hiba történt az égitest törlése közben")
      }

      setUzenet(`Az #${deleteId} azonositoja égitest sikeresen törölve lett`)
      setDeleteId('')
    }catch(err){
      setHiba((err as Error).message)
    }finally{
      setLoading(false)
    }
  };



  return (
    <div className="page-container">
      <div className="content-card">
        <h2>Égitest törlése</h2>

        <form onSubmit={handleDelete} className="space-form">
          <input
            type="number"
            min="1"
            placeholder="Törlendő égitest ID-ja (pl. 3)"
            value={deleteId}
            onChange={(e) => setDeleteId(e.target.value)}
            required
          />
          <button type="submit" className="space-btn btn-danger" disabled={loading}>
            {loading ? "Törlés folyamatba..." : "Égitest törlése"}
          </button>
        </form>

        {uzenet && <p className="success-msg">{uzenet}</p>}
        {hiba && <p className="error-msg">{hiba}</p>}
      </div>
    </div>
  );
}