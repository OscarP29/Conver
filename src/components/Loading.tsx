import { Loader2 } from "lucide-react"

export default function Loading() {
	return (
		<div className="bg-background flex h-screen w-full items-center justify-center">
			<div className="flex flex-col items-center justify-center">
				<Loader2 size={48} className="text-primary animate-spin" />
				<p className="text-secondary-foreground animate-pulse">Checking dependencies</p>
			</div>
		</div>
	)
}
