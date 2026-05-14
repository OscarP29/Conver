import { useState } from "react"
import { open } from "@tauri-apps/plugin-dialog"
import { getExtension } from "../utils/getExtencion"
import { FILE_TYPES, FileType } from "../types/typeFile"

interface SelectedFile {
	filePath: string
	fileName: string
	typeFile: FileType
	extension: string
}

const filters = Object.entries(FILE_TYPES).map(([name, extensions]) => ({
	name,
	extensions: [...extensions],
}))

export default function useFileSelector() {
	const [file, setFile] = useState<SelectedFile>()

	const openFile = async () => {
		const selected = await open({ multiple: false, filters })
		if (!selected) return

		const extensionType = getExtension(selected.split("\\").pop()?.split(".").pop() || "")
		const extension = selected.split("\\").pop()?.split(".").pop() || ""
		const name = selected.split("\\").pop() || selected
		setFile({
			fileName: name,
			filePath: selected,
			typeFile: extensionType,
			extension,
		})
	}

	return { file, openFile, clearFile: () => setFile(undefined) }
}
