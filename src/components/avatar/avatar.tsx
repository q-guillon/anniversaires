export const Avatar = ({ nom }: { nom: string }) => {
	const getInitiale = (n: string) => n.trim()[0]?.toUpperCase() ?? '?'

	return (
		<div className="avatar" aria-hidden="true">
			{getInitiale(nom)}
		</div>
	)
}