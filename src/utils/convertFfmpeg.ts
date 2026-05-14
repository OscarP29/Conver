import { invoke } from "@tauri-apps/api/core"
import { save } from "@tauri-apps/plugin-dialog"
import { island } from "react-island"

interface FileInfo {
	filePath: string
	fileName: string
}
export default function convertFfmpeg(file: FileInfo | undefined) {
	const convert = async (to: string) => {
		if (!file) return

		const outputPath = await save({
			filters: [{ name: to.toUpperCase(), extensions: [to] }],
			defaultPath: `${file.fileName.split(".")[0]}.${to}`,
		})
		if (!outputPath) return

		try {
			const result: string = await invoke("convert_ffmpeg", {
				input: file.filePath,
				output: outputPath,
			})
			island.success(result)
		} catch (err) {
			island.error("Something didn't go right :(")
			console.error(err)
		}
	}

	return { convert }
}
