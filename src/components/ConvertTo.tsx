import { ArrowRightIcon, FileTextIcon, ImageIcon, MusicIcon, VideoIcon } from "lucide-react"
import { useState } from "react"
import { FILE_TYPES, FileType } from "../types/typeFile"
import Buttom from "./Buttom"

const ICONS_MAP = {
	audio: <MusicIcon className="h-5 w-5" />,
	video: <VideoIcon className="h-5 w-5" />,
	image: <ImageIcon className="h-5 w-5" />,
	document: <FileTextIcon className="h-5 w-5" />,
}

interface ConvertToProps {
	typeFile: FileType
	extension: string
	onConvertFfmpeg: (to: string) => void
	onConvertPandoc: (to: string) => void
	loading: boolean
}

export default function ConvertTo({ typeFile, onConvertFfmpeg, onConvertPandoc, extension, loading }: ConvertToProps) {
	const formats = FILE_TYPES[typeFile].filter(fmt => fmt !== extension)
	const [outputFormat, setOutputFormat] = useState(formats[0])
	const Icon = ICONS_MAP[typeFile]
	const handlerConvert = () => {
		if (typeFile === "document") {
			onConvertPandoc(outputFormat)
		} else {
			onConvertFfmpeg(outputFormat)
		}
	}
	return (
		<div className="rounded-xl">
			<div className="bg-primary-foreground border-primary/40 shadow-primary rounded-lg border p-4 shadow-xs">
				<div className="flex items-center gap-3">
					<div className="flex-1">
						<p className="text-secondary-foreground mb-1.5 text-sm font-bold tracking-wide">FROM</p>
						<div className="border-primary text-secondary-foreground inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium">
							{Icon}
							<p className="uppercase">{extension}</p>
						</div>
					</div>

					<div className="border-primary bg-primary mt-6 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border">
						<ArrowRightIcon className="text-primary-foreground h-5 w-5" />
					</div>

					<div className="flex-1">
						<p className="text-secondary-foreground mb-1.5 text-sm font-bold tracking-wide">TO</p>
						<select
							value={outputFormat}
							onChange={e => setOutputFormat(e.target.value)}
							className="border-primary text-secondary-foreground text-md w-full rounded-md border px-4 py-2">
							{formats.map((fmt, i) => (
								<option key={i} value={fmt}>
									{fmt.toUpperCase()}
								</option>
							))}
						</select>
					</div>
				</div>

				<div className="border-primary mt-4 flex justify-end border-t pt-4">
					<Buttom loading={loading} onClick={handlerConvert} disabled={loading}>
						Convert <ArrowRightIcon />
					</Buttom>
				</div>
			</div>
		</div>
	)
}
