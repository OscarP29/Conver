import { motion, AnimatePresence } from "framer-motion"
import { Box } from "lucide-react"
import { useEffect, useState } from "react"
import { ensureAllDeps } from "../utils/dependencesFuncions"
import { DepStatus } from "../types/typeFile"
import uselistenDepsProgress from "../hooks/listenDepsProgress"

const DEPENDENCIES = [
	{
		id: "ffmpeg",
		name: "Ffmpeg",
	},
	{
		id: "pandoc",
		name: "Pandoc",
	},
]

interface ModalDependenciesProps {
	initialCheck: DepStatus[]
	open: boolean
}

export default function ModalDependencies({ initialCheck, open }: ModalDependenciesProps) {
	const [visible, setVisible] = useState<boolean>(true)
	const states = uselistenDepsProgress(initialCheck)
	const AllDependencies = Object.values(states).filter(s => s.phase === "done").length === DEPENDENCIES.length
	const hasError = Object.values(states).some(s => s.phase === "error")

	useEffect(() => {
		const download = async () => {
			try {
				await ensureAllDeps()
			} catch (e) {
				console.log(e)
			}
		}
		download()
	}, [])

	if (!open) return null
	return (
		<AnimatePresence>
			{visible && (
				<motion.div
					key="overlay"
					className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.2 }}>
					<motion.div
						key="modal"
						className="bg-background border-primary w-100 rounded-xl border p-6 shadow-xl"
						initial={{ opacity: 0, y: 10, scale: 0.97 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 6, scale: 0.97 }}
						transition={{ type: "spring", stiffness: 380, damping: 30 }}>
						<div className="mb-5 flex items-center gap-3">
							<div className="bg-primary border-primary text-primary-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
								<Box />
							</div>
							<div className="text-secondary-foreground text-md flex gap-2 leading-none font-medium">
								{AllDependencies ? (
									<p>Installation completed</p>
								) : (
									<>
										<p>Installing dependencies</p>
										<motion.span
											className="ml-1"
											animate={{ opacity: [0, 1, 1, 1] }}
											transition={{
												duration: 1.2,
												repeat: Infinity,
												repeatType: "reverse",
											}}>
											. . .
										</motion.span>
									</>
								)}
							</div>
						</div>

						<div className="space-y-4">
							{DEPENDENCIES.map(d => {
								const dependencie = states[d.id]
								console.log(dependencie)
								return (
									<div key={d.id}>
										<div className="mb-1.5 flex items-center justify-between">
											<span className="text-foreground flex items-center gap-1.5 font-medium">{d.name}</span>
											<div className="flex items-center gap-2">
												<span className={`rounded px-1.5 py-0.5 text-sm capitalize`}>{dependencie.metaLabel}</span>
												<span className={`rounded px-1.5 py-0.5 text-sm capitalize`}>{dependencie.phase}</span>
											</div>
										</div>

										{/* Track */}
										<div className="bg-secondary h-1 w-full overflow-hidden rounded-full">
											<motion.div
												className={`${dependencie.phase === "done" ? "bg-primary" : ""} h-full rounded-full`}
												initial={{ width: 0 }}
												animate={{ width: `${dependencie.percent ?? 100}%` }}
												transition={{ ease: "linear", duration: 0.15 }}
											/>
										</div>
									</div>
								)
							})}
						</div>

						<div className="border-secondary-foreground my-4 border-t" />

						{AllDependencies ? (
							<div className="flex items-center justify-between">
								<span className="text-secondary-foreground text-sm opacity-80">All dependencies ready</span>
								<button
									onClick={() => setVisible(!visible)}
									className="border-primary hover:bg-primary/80 bg-primary text-primary-foreground flex cursor-pointer items-center gap-2 rounded-md border px-4 py-1.5 text-sm font-bold transition-colors">
									Done!
								</button>
							</div>
						) : hasError ? (
							<div className="flex items-center justify-between">
								<span className="flex items-center gap-1 text-sm text-red-500">One or more installs failed</span>

								<button
									onClick={() => ensureAllDeps()}
									className="border-primary hover:bg-primary/80 bg-primary text-primary-foreground flex cursor-pointer items-center gap-2 rounded-md border px-4 py-1.5 text-sm font-bold transition-colors">
									Retry
								</button>
							</div>
						) : null}
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	)
}
