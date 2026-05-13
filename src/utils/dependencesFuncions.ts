import { invoke } from "@tauri-apps/api/core"
import { listen } from "@tauri-apps/api/event"
import { DepStatus, DownloadProgress } from "../types/typeFile"

export function listenDepsProgress(callback: (progress: DownloadProgress) => void) {
	return listen<DownloadProgress>("dep:progress", event => {
		callback(event.payload)
	})
}

export async function checkDeps(): Promise<DepStatus[]> {
	return invoke<DepStatus[]>("check_deps")
}

export async function ensureAllDeps(): Promise<DepStatus[]> {
	return invoke<DepStatus[]>("ensure_all_deps")
}
