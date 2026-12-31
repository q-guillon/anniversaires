import { ACCUEIL } from 'src/text/text'
import { Avatar } from 'src/components/avatar/avatar'
import { dateLabel, getNextBirthday } from 'src/dates'
import { NavBar } from 'src/components/nav/NavBar'
import { useContext } from 'react'
import { AppContext } from 'src/context/vueContext'
import { NextBirthday } from 'src/pages/accueil/components/nextBirthday'
import { Birthday } from 'src/pages/models/birthday'

const MAX_BIRTHDAYS_DISPLAYED = 6

export const Accueil = () => {
	const { amis } = useContext(AppContext)

	const birthdays = amis.map(ami => getNextBirthday(ami))
	const sortedBirthdays = birthdays.sort((a, b) => a.date.getTime() - b.date.getTime())
	const [firstBirthday, ...upcomingBirthdays] = sortedBirthdays

	const getDetailsLabel = (birthday: Birthday) => {
		const date = dateLabel(birthday.date)
		const age = birthday.age ? ` · ${birthday.age} ans` : ''
		return `${date}${age}`
	}

	if (amis.length === 0) {
		return (
			<>
				<p className="vide">
					{ACCUEIL.EMPTY}
				</p>

				<NavBar />
			</>
		)
	}

	return (
		<>
			<h1>{ACCUEIL.TITRE}</h1>

			<NextBirthday birthday={firstBirthday} />

			{upcomingBirthdays.length > 0 &&
				<h2>{ACCUEIL.UPCOMING}</h2>
			}

			{upcomingBirthdays.slice(0, MAX_BIRTHDAYS_DISPLAYED).map((birthday) => (
				<div className="ligne" key={birthday.ami.id}>
					<Avatar nom={birthday.ami.nom} />

					<div className="ligne-texte">
						<b>{birthday.ami.nom}</b>

						<span>{getDetailsLabel(birthday)}</span>
					</div>

					<span className="jours">
						{ACCUEIL.COUNTDOWN(birthday.countdown)}
					</span>
				</div>
			))}

			<NavBar />
		</>
	)
}