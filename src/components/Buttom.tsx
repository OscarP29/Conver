import { Loader2 } from "lucide-react"
import { ComponentPropsWithoutRef } from "react"

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
	loading?: boolean
	disabled?: boolean
}
export default function Buttom({ disabled, onClick, loading, children }: ButtonProps) {
	return (
		<button
			className={`border-primary hover:bg-primary/80 bg-primary text-primary-foreground flex items-center gap-2 rounded-md border px-4 py-1.5 text-sm font-bold transition-colors ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
			disabled={disabled}
			onClick={onClick}>
			{loading ? <Loader2 className="animate-spin" /> : children}
		</button>
	)
}
