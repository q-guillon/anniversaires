import { ACCUEIL } from 'src/text/text'
import { countdownLabel, dateLabel } from 'src/dates'
import { Birthday } from 'src/pages/models/birthday'
import React from 'react'

interface Props {
	birthday: Birthday
}

export const NextBirthday: React.FC<Props> = ({ birthday }) => {
	const getDetailsLabel = () => {
		const date = dateLabel(birthday.date)
		const age = birthday.age ? ` · ${birthday.age} ans ` : ''
		const countDown = countdownLabel(birthday.countdown)
		return `${date}${age}${countDown}`
	}

	return (
		<section className="hero">
			<div className="hero-label">
				{ACCUEIL.UPCOMING}
			</div>

			<div className="hero-nom">
				{birthday.ami.nom}
			</div>

			<div>
				{getDetailsLabel()}
			</div>
		</section>
	)
}