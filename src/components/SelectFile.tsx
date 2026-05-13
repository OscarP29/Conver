import { CloudUpload } from "lucide-react"

interface SelectFileProps {
	onClick: () => void
	types?: string[]
}

export default function SelectFile({ onClick, types = ["Image", "Document", "Video", "Audio"] }: SelectFileProps) {
	return (
		<div
			onClick={onClick}
			role="button"
			tabIndex={0}
			onKeyDown={e => e.key === "Enter" && onClick()}
			className="group border-primary/40 hover:border-primary/70 hover:bg-muted/50 flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed bg-white px-8 py-10 transition-colors">
			<div className="border-primary/30 bg-muted text-primary-foreground group-hover:border-primary/60 bg-primary group-hover:bg-muted/80 flex h-12 w-12 items-center justify-center rounded-lg border transition-colors">
				<CloudUpload />
			</div>

			<div className="flex flex-col items-center gap-1 text-center">
				<p className="text-secondary-foreground text-2xl font-medium">Select a file</p>
			</div>

			{types.length > 0 && (
				<div className="flex flex-wrap justify-center gap-1.5">
					{types.map(fmt => (
						<span
							key={fmt}
							className="border-primary/30 bg-muted text-muted-foreground text-secondary-foreground rounded border px-2 py-0.5 text-sm font-medium tracking-wide">
							{fmt}
						</span>
					))}
				</div>
			)}
		</div>
	)
}
