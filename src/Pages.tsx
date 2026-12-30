import { Accueil } from 'src/pages/accueil/accueil'
import { UpdateAmi } from 'src/pages/forms/updateAmi'
import { Amis } from 'src/pages/amis/amis'
import { useContext } from 'react'
import { AppContext, Page } from 'src/context/vueContext'
import { AddAmi } from 'src/pages/forms/addAmi'

export const Pages = () => {
	const { page } = useContext(AppContext)

	const renderPage = () => {
		switch (page) {
			case Page.Accueil:
				return <Accueil />
			case Page.Amis:
				return <Amis />
			case Page.AddAmi:
				return <AddAmi />
			case Page.UpdateAmi:
				return <UpdateAmi />
		}
	}

	return renderPage()
}
