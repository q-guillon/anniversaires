import { Ami } from 'src/pages/models/ami'

export interface Birthday {
	ami: Ami
	date: Date
	countdown: number
	age: number | null
}