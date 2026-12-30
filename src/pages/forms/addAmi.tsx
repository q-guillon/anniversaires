import { useContext } from 'react'
import { Ami } from 'src/pages/models/ami'
import { ADD_AMI, BUTTON } from 'src/text/text'
import { AppContext, Page } from 'src/context/vueContext'
import { database } from 'src/database'
import { AmiForm } from 'src/pages/forms/amiForm'

export const AddAmi = () => {
	const { setPage } = useContext(AppContext)

	const goToAmis = () => setPage(Page.Amis)

	const submitForm = async (newAmi: Omit<Ami, 'id'>) => {
		await database.amis.add(newAmi)
		goToAmis()
	}


	return (
		<div>
			<div className="entete">
				<button type="button" className="lien" onClick={goToAmis}>
					{BUTTON.CANCEL}
				</button>

				<h1>
					{ADD_AMI.TITRE}
				</h1>

				<span style={{ width: 64 }} />
			</div>

			<AmiForm onSubmit={submitForm} submitLabel={BUTTON.ADD} />
		</div>
	)
}