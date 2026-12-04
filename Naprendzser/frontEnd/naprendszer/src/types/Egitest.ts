export interface Egitest {
    tipus_neve:string
  }
  
  export type UjEgitestAdat = Omit<Egitest, 'id'>;