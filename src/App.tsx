import { AppContextProvider } from 'src/context/vueContext'
import { Pages } from 'src/Pages'

export default function App() {

	return (
		<div className="app">
			<main>
				<AppContextProvider>
					<Pages />
				</AppContextProvider>
			</main>
		</div>
	)
}
