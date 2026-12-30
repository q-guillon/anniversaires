import { Ami } from 'src/pages/models/ami'
import { COUNTDOWN } from 'src/text/text'
import { Birthday } from 'src/pages/models/birthday'

export const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

export const dateLabel = (date: Date) => `${date.getDate()} ${MOIS[date.getMonth()]}`

export const countdownLabel = (countdown: number) => {
	switch (countdown) {
		case 0:
			return COUNTDOWN.TODAY
		case 1:
			return COUNTDOWN.TOMORROW
		default:
			return COUNTDOWN.IN_X_DAYS(countdown)
	}
}

const getBirthdayDateOfAnnee = (ami: Ami, annee: number) => {
	const date = new Date(annee, ami.mois - 1, ami.jour)
	// Anniversaire le 29 février, une année où il n'y en a pas : on définit le 28 février.
	if (ami.mois === 2 && ami.jour === 29 && date.getMonth() !== 1) {
		return new Date(annee, 1, 28)
	}
	return date
}

// Prochain anniversaire : date, jours restants, âge atteint (si l'année est connue)
export const getNextBirthday = (ami: Ami, now = new Date()): Birthday => {
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
	let date = getBirthdayDateOfAnnee(ami, today.getFullYear())
	if (date < today) date = getBirthdayDateOfAnnee(ami, today.getFullYear() + 1)
	return {
		ami: ami,
		date: date,
		countdown: Math.round((date.getTime() - today.getTime())/ 864e5),
		age: ami.annee ? date.getFullYear() - ami.annee : null
	}
}
