import { useState } from 'react';

export default function EgitestTorlese() {
  const [deleteId, setDeleteId] = useState('');
  const [uzenet, setUzenet] = useState('');

  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteId.trim()) return;

    setUzenet(`A(z) #${deleteId} azonosítójú égitest törlésre kijelölve.`);
    setDeleteId('');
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
          <button type="submit" className="space-btn btn-danger">
            Égitest törlése
          </button>
        </form>

        {uzenet && <p className="success-msg">{uzenet}</p>}
      </div>
    </div>
  );
}