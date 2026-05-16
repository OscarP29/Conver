import { invoke } from "@tauri-apps/api/core"
import { save } from "@tauri-apps/plugin-dialog"
import { useState } from "react"
import { island } from "react-island"

interface FileInfo {
	filePath: string
	fileName: string
}
export default function useConvertPandoc(file: FileInfo | undefined) {
	const [loading, setLoading] = useState<boolean>(false)
	const convertPandoc = async (to: string) => {
		if (!file) return

		const outputPath = await save({
			filters: [{ name: to.toUpperCase(), extensions: [to] }],
			defaultPath: `${file.fileName.split(".")[0]}.${to}`,
		})
		if (!outputPath) return

		try {
			setLoading(true)

			const result: string = await invoke("convert_pandoc", {
				input: file.filePath,
				output: outputPath,
			})
			island.success(result)
		} catch (err) {
			island.error("Something didn't go right :(")
			console.error(err)
		} finally {
			setLoading(false)
		}
	}

	return { convertPandoc, loading }
}
