import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { UjEgitestAdat } from '../types/Egitest';

export default function UjEgitest() {
  const navigate = useNavigate();

  const [neve, setNeve] = useState('');
  const [tipusId, setTipusId] = useState('');
  const [tomeg, setTomeg] = useState('');
  const [egyenlitoriSugar, setEgyenlitoriSugar] = useState('');
  const [holdakSzama, setHoldakSzama] = useState('');
  const [napTavolsag, setNapTavolsag] = useState('');
  const [foldTavolsag, setFoldTavolsag] = useState('');
  const [leiras, setLeiras] = useState('');
  const [url, setUrl] = useState('');

  const [hiba, setHiba] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHiba('');
    setLoading(true);

    const ujEgitest: UjEgitestAdat = {
      neve: neve.trim(),
      tipus_id: Number(tipusId),
      tomeg: Number(tomeg),
      egyenlitori_sugar: Number(egyenlitoriSugar),
      holdak_szama: Number(holdakSzama),
      nap_tavolsag: Number(napTavolsag),
      fold_tavolsag: Number(foldTavolsag),
      leiras: leiras.trim(),
      url: url.trim(),
    };

    try {
      const response = await fetch('http://localhost:3000/api/egitestek', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ujEgitest),
      });

      if (!response.ok) {
        throw new Error('Nem sikerült rögzíteni az új égitestet!');
      }

      // Sikeres mentés után átirányít az égitestek listájára
      navigate('/egitestek');
    } catch (err) {
      setHiba((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="content-card">
        <h2>Új égitest feltöltése</h2>

        <form onSubmit={handleSubmit} className="space-form-grid">
          <div className="form-group">
            <label>Égitest neve</label>
            <input
              type="text"
              placeholder="pl. Mars"
              value={neve}
              onChange={(e) => setNeve(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Típus ID</label>
            <input
              type="number"
              min="1"
              placeholder="pl. 1"
              value={tipusId}
              onChange={(e) => setTipusId(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Tömeg</label>
            <input
              type="number"
              step="any"
              placeholder="pl. 6.39"
              value={tomeg}
              onChange={(e) => setTomeg(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Egyenlítői sugár (km)</label>
            <input
              type="number"
              step="any"
              placeholder="pl. 3389.5"
              value={egyenlitoriSugar}
              onChange={(e) => setEgyenlitoriSugar(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Holdak száma</label>
            <input
              type="number"
              min="0"
              placeholder="pl. 2"
              value={holdakSzama}
              onChange={(e) => setHoldakSzama(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Távolság a Naptól</label>
            <input
              type="number"
              step="any"
              placeholder="pl. 227.9"
              value={napTavolsag}
              onChange={(e) => setNapTavolsag(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Távolság a Földtől</label>
            <input
              type="number"
              step="any"
              placeholder="pl. 78.3"
              value={foldTavolsag}
              onChange={(e) => setFoldTavolsag(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Kép URL</label>
            <input
              type="url"
              placeholder="https://..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Leírás</label>
            <textarea
              rows={3}
              placeholder="Rövid leírás az égitestről..."
              value={leiras}
              onChange={(e) => setLeiras(e.target.value)}
              required
            />
          </div>

          <div className="full-width">
            <button type="submit" className="space-btn" disabled={loading}>
              {loading ? 'Mentés folyamatban...' : 'Égitest rögzítése'}
            </button>
          </div>
        </form>

        {hiba && <p className="error-msg">{hiba}</p>}
      </div>
    </div>
  );
}