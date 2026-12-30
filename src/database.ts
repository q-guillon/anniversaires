import Dexie, { type EntityTable } from 'dexie'
import { Ami } from 'src/pages/models/ami'

export const database = new Dexie('anniversaires') as Dexie & { amis: EntityTable<Ami, 'id'> }
database.version(1).stores({ amis: '++id, nom' })
