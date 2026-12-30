const ERRORS = {
	NAME: 'Le nom est obligatoire.',
	DATE: 'Date invalide.'
}

export const validateForm = (
	nom: string,
	jour: string,
	mois: string,
) => {
	if (!nom.trim()) return ERRORS.NAME
	if (!jour || !mois) return ERRORS.DATE
	return null
}