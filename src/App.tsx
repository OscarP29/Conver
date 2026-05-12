import { invoke } from "@tauri-apps/api/core"
import { useState } from "react"
import { open, save } from "@tauri-apps/plugin-dialog"

export default function App() {
	const [file, setFile] = useState<{ filePath: string; fileName: string }>()

	const openFile = async () => {
		const selected = await open({
			multiple: false,
			filters: [{ name: "Video", extensions: ["mp4", "avi", "mkv"] }],
		})
		if (!selected) return
		console.log(selected)
		setFile({ fileName: selected.split("/").pop() || selected, filePath: selected })
	}

	async function handleConvert() {
		if (!file) return
		console.log(file)
		const outputPath = await save({
			filters: [{ name: "MP3", extensions: ["mp3"] }],
			defaultPath: "output.mp3",
		})

		if (!outputPath) return
		try {
			const result = await invoke("convert_ffmpeg", {
				input: file.filePath,
				output: outputPath,
			})

			console.log(result)
		} catch (error) {
			console.error(error)
		}
	}
	return (
		<main className="bg-red-500">
			<p>{file?.fileName || "no file select"}</p>
			<button onClick={openFile}>Select File</button>
			<button
				onClick={handleConvert}
				className="rounded-xl bg-red-500 px-4 py-3 font-semibold text-white transition hover:bg-red-400">
				Convertir a MP3
			</button>
		</main>
	)
}
