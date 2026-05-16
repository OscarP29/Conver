// TitleBar.tsx
import { getCurrentWindow } from "@tauri-apps/api/window"
import { Minus, X } from "lucide-react"

const appWindow = getCurrentWindow()

export function TitleBar() {
	return (
		<div
			data-tauri-drag-region
			className="bg-background border-accent fixed top-0 right-0 left-0 flex h-9 items-center justify-between border-b px-4 select-none">
			<div className="flex items-center gap-2">
				<img src="/src-tauri/icons/64x64.png" className="h-4 w-4" />
				<span data-tauri-drag-region className="text-secondary-foreground text-sm font-semibold">
					Convert
				</span>
			</div>

			<div className="flex gap-1.5">
				<button
					className="bg-accent text-accent-foreground cursor-pointer rounded-full p-1.5 transition-all hover:brightness-90"
					onClick={() => appWindow.minimize()}>
					<Minus size={12} />
				</button>
				<button
					className="bg-primary text-primary-foreground cursor-pointer rounded-full p-1.5 transition-all hover:brightness-90"
					onClick={() => appWindow.close()}>
					<X size={12} />
				</button>
			</div>
		</div>
	)
}
