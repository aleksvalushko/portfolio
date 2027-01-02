export function SectionHeader({
	eyebrow,
	title,
	titleAccent,
	description,
}: {
	eyebrow: string;
	title: string;
	titleAccent?: string;
	description?: string;
}) {
	return (
		<div>
			<p className='eyebrow'>{eyebrow}</p>
			<h2 className='mt-section-title text-specialization'>
				{title}
				<br />
				<span className='text-accent'>{titleAccent}</span>
			</h2>
			<p className='text-muted mt-section-description text-description'>{description}</p>
		</div>
	);
}
