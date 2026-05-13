import { invoke } from "@tauri-apps/api/core"
import { useState } from "react"
import { open, save } from "@tauri-apps/plugin-dialog"
import { motion, AnimatePresence } from "framer-motion"
import SelectFile from "./components/SelectFile"
import ConvertTo from "./components/ConvertTo"
import SeletedFile from "./components/SeletedFile"

export default function App() {
	const [file, setFile] = useState<{ filePath: string; fileName: string }>()

	const openFile = async () => {
		const selected = await open({
			multiple: false,
			filters: [{ name: "Video", extensions: ["mp4", "avi", "mkv"] }],
		})
		if (!selected) return
		setFile({ fileName: selected.split("/").pop() || selected, filePath: selected })
	}

	async function handleConvert() {
		if (!file) return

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
		<main className="bg-background flex h-screen flex-col gap-2 px-8 py-4">
			<AnimatePresence mode="wait">
				{file ? (
					<motion.div
						key="selected"
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.25, ease: "easeInOut" }}
						style={{ overflow: "hidden", padding: "4px", margin: "-4px" }}>
						<SeletedFile nameFile={file.fileName} typeFile="image" deleteFile={() => setFile(undefined)} />
					</motion.div>
				) : (
					<motion.div
						key="select"
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.25, ease: "easeInOut" }}
						className="flex-1"
						style={{ overflow: "hidden", padding: "4px", margin: "-4px" }}>
						<SelectFile onClick={openFile} />
					</motion.div>
				)}
			</AnimatePresence>

			<AnimatePresence>
				{file && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.25, ease: "easeInOut", delay: 0.05 }}
						style={{ overflow: "hidden", padding: "4px", margin: "-4px" }}>
						<ConvertTo typeFile="image" onConvert={handleConvert} />
					</motion.div>
				)}
			</AnimatePresence>
		</main>
	)
}
