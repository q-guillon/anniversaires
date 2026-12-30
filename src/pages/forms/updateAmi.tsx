import { useContext } from 'react'
import { Ami } from 'src/pages/models/ami'
import { BUTTON, UPDATE_AMI } from 'src/text/text'
import { AppContext, Page } from 'src/context/vueContext'
import { database } from 'src/database'
import { AmiForm } from 'src/pages/forms/amiForm'

export const UpdateAmi = () => {
	const { setPage, amiToUpdate } = useContext(AppContext)

	if (!amiToUpdate) {
		return
	}

	const goToAmis = () => setPage(Page.Amis)

	const submitForm = async (newAmi: Omit<Ami, 'id'>) => {
		await database.amis.update(amiToUpdate.id, newAmi)
		goToAmis()
	}

	return (
		<div>
			<div className="entete">
				<button
					type="button"
					className="lien"
					onClick={goToAmis}
				>
					{BUTTON.CANCEL}
				</button>

				<h1>
					{UPDATE_AMI.TITRE(amiToUpdate.nom)}
				</h1>

				<span style={{ width: 64 }} />
			</div>

			<AmiForm
				onSubmit={submitForm}
				submitLabel={BUTTON.SAVE}
				initialValues={{
					nom: amiToUpdate.nom,
					jour: String(amiToUpdate.jour),
					mois: String(amiToUpdate.mois),
					annee: amiToUpdate.annee ? String(amiToUpdate.annee) : ''
				}}
			/>
		</div>
	)
}