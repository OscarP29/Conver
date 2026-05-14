import { useEffect, useState } from "react"
import { checkDeps } from "../utils/dependencesFuncions"
import { DepStatus } from "../types/typeFile"

export default function useDepsCheck() {
	const [depsStatus, setDepsStatus] = useState<DepStatus[]>([])
	const [checking, setChecking] = useState(true)

	useEffect(() => {
		checkDeps()
			.then(setDepsStatus)
			.finally(() => setChecking(false))
	}, [])

	const allReady = depsStatus.every(d => d.found)
	return { depsStatus, checking, allReady }
}
