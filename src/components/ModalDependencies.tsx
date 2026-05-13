import { motion, AnimatePresence } from "framer-motion"
import { Box } from "lucide-react"
import { useEffect, useState } from "react"
import { listenDepsProgress, ensureAllDeps } from "../utils/dependencesFuncions"
import { DepStatus } from "../types/typeFile"

type Phase = "waiting" | "downloading" | "extracting" | "done" | "error"

interface DepState {
	phase: Phase
	percent: number
	metaLabel: string
}

// const INITIAL_DEPENDENCIES: DepStatus[] = [
// 	{
// 		name: "ffmpeg",
// 		found: false,
// 		path: "",
// 	},
// 	{
// 		name: "ffmpeg",
// 		found: false,
// 		path: "",
// 	},
// ]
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

function formatMB(percent: number, totalBytes: number) {
	const currentMB = ((percent / 100) * totalBytes) / (1024 * 1024)
	const totalMB = totalBytes / (1024 * 1024)

	return `${currentMB.toFixed(1)} / ${totalMB.toFixed(1)} MB`
}

interface ModalDependenciesProps {
	initialCheck: DepStatus[]
}

export default function ModalDependencies({ initialCheck }: ModalDependenciesProps) {
	const [states, setStates] = useState<Record<string, DepState>>(() => {
		const initial: Record<string, DepState> = {}
		initialCheck.forEach(dep => {
			initial[dep.name] = dep.found
				? { phase: "done", percent: 100, metaLabel: "already installed" }
				: { phase: "waiting", percent: 0, metaLabel: "—" }
		})
		return initial
	})
	useEffect(() => {
		const download = async () => {
			try {
				const dependenciesStatus = await ensureAllDeps()
				console.log(dependenciesStatus)
				// setDependenciesState(dependenciesStatus)
			} catch (e) {
				console.log(e)
			}
		}
		download()
	}, [])

	useEffect(() => {
		const unListen = listenDepsProgress(p => {
			setStates(prev => {
				const dependencieState = { ...prev[p.dep] }

				if (p.status === "downloading") {
					dependencieState.phase = "downloading"
					dependencieState.percent = p.percent
					dependencieState.metaLabel = formatMB(p.percent, p.total_bytes)
				} else if (p.status === "extracting") {
					dependencieState.phase = "extracting"
					dependencieState.percent = 100
					dependencieState.metaLabel = "extracting..."
				} else if (p.status === "done") {
					dependencieState.phase = "done"
					dependencieState.percent = 100
					dependencieState.metaLabel = formatMB(p.percent, p.total_bytes)
				} else if (p.status === "error") {
					dependencieState.phase = "error"
					dependencieState.metaLabel = "failed"
				}

				return { ...prev, [p.dep]: dependencieState }
			})
		})
		return () => {
			unListen.then(fn => fn())
		}
	}, [])

	return (
		<AnimatePresence>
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
						<p className="text-secondary-foreground text-md leading-none font-medium">
							Installing dependencies{" "}
							<motion.span
								className="ml-1"
								animate={{ opacity: [0, 1, 0] }}
								transition={{
									duration: 1.2,
									repeat: Infinity,
								}}>
								. . .
							</motion.span>
						</p>
					</div>

					{/* Deps */}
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
											<span className={`rounded px-1.5 py-0.5 text-sm`}>{dependencie.phase}</span>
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

					{/* Divider */}
					<div className="border-secondary-foreground my-4 border-t" />

					{/* Footer */}
					<div className="flex items-center justify-between">
						<span className="text-secondary-foreground text-sm opacity-80">All dependencies ready</span>
						<button className="border-primary hover:bg-primary/80 bg-primary text-primary-foreground flex cursor-pointer items-center gap-2 rounded-md border px-4 py-1.5 text-sm font-bold transition-colors">
							Done!
						</button>
					</div>
				</motion.div>
			</motion.div>
		</AnimatePresence>
	)
}
