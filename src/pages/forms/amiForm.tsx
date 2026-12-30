import { AMI_FIELDS } from 'src/text/text'
import React, { ChangeEvent, useState } from 'react'
import { Ami } from 'src/pages/models/ami'
import { validateForm } from 'src/pages/forms/validateForm'

export type AmiFormValues = {
	nom: string
	jour: string
	mois: string
	annee: string
}

interface Props {
	onSubmit: (newAmi: Omit<Ami, 'id'>) => void
	submitLabel: string
	initialValues?: AmiFormValues
}

export const AmiForm: React.FC<Props> = ({ onSubmit, submitLabel, initialValues }) => {
	const [nom, setNom] = useState(initialValues?.nom ?? '')
	const [jour, setJour] = useState(initialValues?.jour ?? '')
	const [mois, setMois] = useState(initialValues?.mois ?? '')
	const [annee, setAnnee] = useState(initialValues?.annee ?? '')
	const [erreur, setErreur] = useState('')

	const num = (set: (v: string) => void) => (e: ChangeEvent<HTMLInputElement>) => set(e.target.value.replace(/\D/g, ''))

	const submitForm = (e: any) => {
		e.preventDefault()
		const result = validateForm(nom, jour, mois)

		if (result) {
			setErreur(result)
			return
		}

		const newAmi = {
			nom: nom.trim(),
			jour: Number(jour),
			mois: Number(mois),
			annee: annee === '' ? null : Number(annee)
		}
		onSubmit(newAmi)
	}

	return (
		<form onSubmit={submitForm}>
			<label>
				{AMI_FIELDS.NOM}

				<input
					className="champ"
					value={nom}
					onChange={(e) => setNom(e.target.value)}
					placeholder="Prénom"
				/>
			</label>

			<div className="trio">
				<label>
					{AMI_FIELDS.JOUR}

					<input
						className="champ"
						inputMode="numeric"
						maxLength={2}
						value={jour}
						onChange={num(setJour)}
						placeholder="JJ"
					/>
				</label>

				<label>
					{AMI_FIELDS.MOIS}

					<input
						className="champ"
						inputMode="numeric"
						maxLength={2}
						value={mois}
						onChange={num(setMois)}
						placeholder="MM"
					/>
				</label>

				<label style={{ flex: 1.4 }}>
					{AMI_FIELDS.ANNEE}

					<input
						className="champ"
						inputMode="numeric"
						maxLength={4} value={annee}
						onChange={num(setAnnee)}
						placeholder="AAAA" />
				</label>
			</div>

			{erreur &&
				<p className="erreur" role="alert">
					{erreur}
				</p>
			}

			<button className="principal">
				{submitLabel}
			</button>
		</form>
	)
}