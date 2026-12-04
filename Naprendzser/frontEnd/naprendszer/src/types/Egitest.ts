export interface Egitest {
    id:number
    neve: string
    egyenlitoSurgar: number
    naptavolsag:number
    holdakSzama: number
    foldtavolsag: number
    leiras: string

  }
  
  export type UjEgitestAdat = Omit<Egitest, 'id'>;