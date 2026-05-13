import { invoke } from "@tauri-apps/api/core"
import { useEffect, useState } from "react"
import { open, save } from "@tauri-apps/plugin-dialog"
import { motion, AnimatePresence } from "framer-motion"
import SelectFile from "./components/SelectFile"
import ConvertTo from "./components/ConvertTo"
import SeletedFile from "./components/SeletedFile"
import { getExtension } from "./utils/getExtencion"
import { DepStatus, FILE_TYPES, FileType } from "./types/typeFile"
import { island, ViewIslands } from "react-island"
import ModalDependencies from "./components/ModalDependencies"
import { checkDeps } from "./utils/dependencesFuncions"

export default function App() {
	const [depsStatus, setDepsStatus] = useState<DepStatus[]>()
	const [checking, setChecking] = useState(true)
	const [file, setFile] = useState<{ filePath: string; fileName: string; typeFile: FileType; extension: string }>()

	useEffect(() => {
		const handlerchecks = async () => {
			const checks = await checkDeps()
			setDepsStatus(checks)
			setChecking(false)
		}
		handlerchecks()
	}, [])

	const filters = Object.entries(FILE_TYPES).map(([name, extensions]) => ({
		name,
		extensions: [...extensions],
	}))
	const openFile = async () => {
		const selected = await open({
			multiple: false,
			filters,
		})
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
		console.log(extension)
	}

	async function handleConvert(to: string) {
		if (!file) return

		const outputPath = await save({
			filters: [{ name: `${to.toUpperCase()}`, extensions: [`${to}`] }],
			defaultPath: `${file.fileName.split(".")[0]}.${to}`,
		})

		if (!outputPath) return
		console.log(outputPath)
		try {
			const result: string = await invoke("convert_ffmpeg", {
				input: file.filePath,
				output: outputPath,
			})
			island.success(result)
		} catch (error) {
			island.error("Something didn't go right :(")
			console.error(error)
		}
	}
	if (checking) return null

	return (
		<main className="bg-background flex h-screen flex-col gap-2 px-8 py-4">
			<ModalDependencies initialCheck={depsStatus!} />
			<ViewIslands position="bottom-right" islandConfig={{ theme: "light" }} />
			<AnimatePresence mode="wait">
				{file ? (
					<motion.div
						key="selected"
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.25, ease: "easeInOut" }}
						style={{ overflow: "hidden", padding: "4px", margin: "-4px" }}>
						<SeletedFile nameFile={file.fileName} typeFile={file.typeFile} deleteFile={() => setFile(undefined)} />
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
						<ConvertTo typeFile={file.typeFile} extension={file.extension} onConvert={handleConvert} />
					</motion.div>
				)}
			</AnimatePresence>
		</main>
	)
}
