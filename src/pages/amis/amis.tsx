import { useContext, useState } from 'react'
import { AMIS } from 'src/text/text'
import { Avatar } from 'src/components/avatar/avatar'
import { dateLabel, getNextBirthday } from 'src/dates'
import { NavBar } from 'src/components/nav/NavBar'
import { AppContext, Page } from 'src/context/appContext'
import { Ami } from 'src/pages/models/ami'

export const Amis = () => {
	const { amis, setAmiToUpdate, setPage } = useContext(AppContext)
	const [searchValue, setSearchValue] = useState('')

	const filteredAmis = amis
		.filter((a) => a.nom.toLowerCase().includes(searchValue.trim().toLowerCase()))
		.sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))

	const updateAmi = (ami: Ami) => {
		setAmiToUpdate(ami)
		setPage(Page.UpdateAmi)

	}

	return (
		<>
			<h1>{AMIS.TITRE}</h1>

			<label htmlFor="q" className="cache">{AMIS.SEARCH}</label>

			<input
				id="q"
				className="champ"
				placeholder={AMIS.SEARCH}
				value={searchValue}
				onChange={e => setSearchValue(e.target.value)}
			/>

			{filteredAmis.map((ami) => (
				<button className="ligne ligne-btn" key={ami.id} onClick={() => updateAmi(ami)}>
					<Avatar nom={ami.nom} />

					<span className="ligne-texte">
						<b>{ami.nom}</b>

						<span>{dateLabel(getNextBirthday(ami).date)}</span>
					</span>

					<span aria-hidden="true">›</span>
				</button>
			))}

			<NavBar />
		</>
	)
}