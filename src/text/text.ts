export const ACCUEIL = {
	TITRE: 'Anniversaires',
	EMPTY: 'Aucun ami pour l\'instant. Appuie sur + pour en ajouter.',
	NEXT_BIRTHDAY: 'Prochain anniversaire',
	UPCOMING: 'À venir',
	COUNTDOWN: (countdown: number) => `J-${countdown}`
}

export const AMIS = {
	TITRE: 'Mes amis',
	SEARCH: 'Rechercher un ami'
}

export const ADD_AMI = {
	TITRE: 'Nouvel ami'
}

export const AMI_FIELDS = {
	NOM: 'Nom',
	JOUR: 'Jour',
	MOIS: 'Mois',
	ANNEE: 'Année (facultatif)'
}

export const UPDATE_AMI = {
	TITRE: (nom: string) => 'Modifier ' + (nom)
}

export const BUTTON = {
	CANCEL: 'Annuler',
	SAVE: 'Enregistrer',
	ADD: 'Ajouter'
}

export const COUNTDOWN = {
	TODAY: 'Aujourd\'hui',
	TOMORROW: 'Demain',
	IN_X_DAYS: (countdown: number) => `dans ${countdown} jours`
}