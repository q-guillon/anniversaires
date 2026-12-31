import React, { useContext } from 'react'
import { Ami } from 'src/pages/models/ami'
import { BUTTON } from 'src/text/text'
import { AppContext, Page } from 'src/context/appContext'
import { database } from 'src/database'
import { AmiForm } from 'src/pages/forms/amiForm'

export const UpdateAmi = () => {
	const { setPage, amiToUpdate } = useContext(AppContext)

	const goToAmis = () => setPage(Page.Amis)

	const submitForm = async (newAmi: Omit<Ami, 'id'>, amiToUpdate: Ami) => {
		await database.amis.update(amiToUpdate.id, newAmi)
		goToAmis()
	}

	const deleteAmi = async (ami: Ami) => {
		await database.amis.delete(ami.id)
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
					{amiToUpdate?.nom}
				</h1>

				<span style={{ width: 64 }} />
			</div>

			{amiToUpdate &&
				<>
					<AmiForm
						onSubmit={newAmi => submitForm(newAmi, amiToUpdate)}
						submitLabel={BUTTON.SAVE}
						initialValues={{
							nom: amiToUpdate.nom,
							jour: String(amiToUpdate.jour),
							mois: String(amiToUpdate.mois),
							annee: amiToUpdate.annee ? String(amiToUpdate.annee) : ''
						}}
					/>

					<button className="secondaire" onClick={() => deleteAmi(amiToUpdate)}>
						{BUTTON.DELETE_FRIEND}
					</button>
				</>
			}
		</div>
	)
}