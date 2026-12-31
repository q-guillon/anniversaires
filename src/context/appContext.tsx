import React, { createContext, useMemo, useState } from 'react'
import { Ami } from 'src/pages/models/ami'
import { useLiveQuery } from 'dexie-react-hooks'
import { database } from 'src/database'

export enum Page {
	Accueil = 'accueil',
	Amis = 'amis',
	AddAmi = 'addAmi',
	UpdateAmi = 'updateAmi',
}

type AppContextType = {
	amis: Ami[]
	amiToUpdate: Ami | null,
	setAmiToUpdate: (ami: Ami) => void,
	page: Page,
	setPage: (page: Page) => void,
}

export const AppContext = createContext<AppContextType>({
	amis: [],
	amiToUpdate: null,
	setAmiToUpdate: () => null,
	page: Page.Accueil,
	setPage: (_page: Page) => null
})
AppContext.displayName = 'App context'

const AUCUN_AMI: Ami[] = []

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [amiToUpdate, setAmiToUpdate] = useState<Ami | null>(null)
	const [page, setPage] = useState<Page>(Page.Accueil)
	const amis = useLiveQuery(() => database.amis.toArray(), []) ?? AUCUN_AMI

	const value = useMemo(
		() => ({ amis, amiToUpdate, setAmiToUpdate, page, setPage }),
		[amis, amiToUpdate, page],
	)

	return (
		<AppContext.Provider value={value}>
			{children}
		</AppContext.Provider>
	)
}