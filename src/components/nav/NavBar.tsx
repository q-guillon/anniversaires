import { useContext } from 'react'
import { AppContext, Page } from 'src/context/appContext'

export const NavBar = () => {
	const { setPage, page } = useContext(AppContext)

	return (
		<nav>
			<button
				className={page === Page.Accueil ? 'actif' : ''}
				onClick={() => setPage(Page.Accueil)}
			>
				Accueil
			</button>

			<button
				className="plus"
				aria-label="Ajouter un ami"
				onClick={() => setPage(Page.AddAmi)}
			>
				+
			</button>

			<button
				className={page === Page.Amis ? 'actif' : ''}
				onClick={() => setPage(Page.Amis)}
			>
				Amis
			</button>
		</nav>
	)
}