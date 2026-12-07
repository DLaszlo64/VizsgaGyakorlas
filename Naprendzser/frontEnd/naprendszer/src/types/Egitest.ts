export interface Egitest {
    neve:string
    bolygo_id:number
    tomeg:number
    egyenlitori_sugar:number
    holdak_szama:number
    nap_tavolsag:number
    fold_tavolsag:number
    tipus_id:number
    leiras:string
    url:string

  }
  
  export type UjEgitestAdat = Omit<Egitest, 'id'>;