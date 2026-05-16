import { motion, AnimatePresence } from "framer-motion"
import SelectFile from "./components/SelectFile"
import ConvertTo from "./components/ConvertTo"
import SeletedFile from "./components/SeletedFile"
import { ViewIslands } from "react-island"
import ModalDependencies from "./components/ModalDependencies"
import useDepsCheck from "./hooks/useDepsCheck"
import useFileSelector from "./hooks/useFileSelector"
import useConvertFfmpeg from "./hooks/useConvertFfmpeg"
import useConvertPandoc from "./hooks/useConvertPandoc"
import { TitleBar } from "./components/TitleBar"
import Loading from "./components/Loading"
import { useState } from "react"

export default function App() {
	const [loading, setLoading] = useState<boolean>(false)
	const { depsStatus, allReady, checking } = useDepsCheck()
	const { file, clearFile, openFile } = useFileSelector()
	const { convertFfmpeg } = useConvertFfmpeg(file, setLoading)
	const { convertPandoc } = useConvertPandoc(file, setLoading)

	return (
		<main className="bg-background flex h-screen flex-col gap-2 px-8 pb-2">
			<ViewIslands position="bottom-right" islandConfig={{ theme: "light" }} />
			<TitleBar />
			<div className="h-8 shrink-0" />
			{checking ? (
				<Loading />
			) : (
				<>
					<ModalDependencies initialCheck={depsStatus!} open={!allReady} />
					<AnimatePresence mode="wait">
						{file ? (
							<motion.div
								key="selected"
								initial={{ height: 0, opacity: 0 }}
								animate={{ height: "auto", opacity: 1 }}
								exit={{ height: 0, opacity: 0 }}
								transition={{ duration: 0.25, ease: "easeInOut" }}
								style={{ overflow: "hidden", padding: "4px", margin: "-4px" }}>
								<SeletedFile nameFile={file.fileName} typeFile={file.typeFile} deleteFile={clearFile} />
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
								<ConvertTo
									typeFile={file.typeFile}
									extension={file.extension}
									onConvertFfmpeg={convertFfmpeg}
									onConvertPandoc={convertPandoc}
									loading={loading}
								/>
							</motion.div>
						)}
					</AnimatePresence>
				</>
			)}
		</main>
	)
}
