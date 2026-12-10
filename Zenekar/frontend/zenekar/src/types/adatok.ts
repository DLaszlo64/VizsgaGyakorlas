export interface Zenekarok{
    id:number,
    nev:string,
    stilus_id:number,
    orszag:string,
    varos:string,
    aktiv_evek:string,
    tagok:string,
    legsikeresebb_album:string,
    kep_url: URL
}

export type UjzenekarokAdat = Omit<Zenekarok, "id">