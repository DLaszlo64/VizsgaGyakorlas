import type { Egitest } from '../types/Egitest';

interface EgitestKartyaProps {
  egitest: Egitest;
}

export default function EgitestKartya({ egitest }: EgitestKartyaProps) {
  return (
    <div className="egitest-item">
      {egitest.url && (
        <img src={egitest.url.trim().replace("/600px-", "/500px-")} alt={egitest.neve} width={240} height={120}/>
      )}

      <h3>
        #{egitest.neve} - {egitest.bolygo_id}
      </h3>
      <p className="egitest-meta">
        <strong>Típus ID:</strong> {egitest.tipus_id} | <strong>Holdak:</strong>{' '}
        {egitest.holdak_szama}
      </p>
      <p className="egitest-meta">
        <strong>Tömeg:</strong> {egitest.tomeg} | <strong>Sugár:</strong>{' '}
        {egitest.egyenlitori_sugar} km
      </p>
      <p className="egitest-meta">
        <strong>Távolság a Naptól:</strong> {egitest.nap_tavolsag} |{' '}
        <strong>Földtől:</strong> {egitest.fold_tavolsag}
      </p>
      <p className="egitest-desc">{egitest.leiras}</p>
    </div>
  );
}