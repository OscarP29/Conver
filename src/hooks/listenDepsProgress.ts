import { useEffect, useState } from "react"
import { listenDepsProgress } from "../utils/dependencesFuncions"
import { DepStatus } from "../types/typeFile"
import formatMB from "../utils/formatMB"

type Phase = "waiting" | "downloading" | "extracting" | "done" | "error"
interface DepState {
	phase: Phase
	percent: number
	metaLabel: string
}

export default function uselistenDepsProgress(initialCheck: DepStatus[]) {
	const [states, setStates] = useState<Record<string, DepState>>(() => {
		const initial: Record<string, DepState> = {}
		initialCheck.forEach(dep => {
			initial[dep.name] = dep.found
				? { phase: "done", percent: 100, metaLabel: "already installed" }
				: { phase: "waiting", percent: 0, metaLabel: "" }
		})
		return initial
	})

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

	return states
}
