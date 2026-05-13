import { ArrowRightIcon, FileTextIcon, ImageIcon, MusicIcon, VideoIcon } from "lucide-react"
import { useState } from "react"

type FileType = "video" | "audio" | "image" | "doc"

const FORMAT_MAP: Record<FileType, { from: string; icon: React.ReactNode; options: string[] }> = {
	audio: { from: "MP3", icon: <MusicIcon />, options: ["WAV", "AAC", "OGG", "FLAC", "M4A", "OPUS", "WMA"] },
	video: { from: "MP4", icon: <VideoIcon />, options: ["MOV", "AVI", "MKV", "WEBM", "FLV", "GIF", "TS"] },
	image: { from: "PNG", icon: <ImageIcon />, options: ["JPG", "WEBP", "AVIF", "GIF", "BMP", "TIFF", "ICO"] },
	doc: { from: "DOCX", icon: <FileTextIcon />, options: ["PDF", "TXT", "ODT", "HTML", "MD", "RTF", "EPUB"] },
}

interface ConvertToProps {
	typeFile: FileType
	onConvert?: (from: string, to: string) => void
}

export default function ConvertTo({ typeFile, onConvert }: ConvertToProps) {
	const [outputFormat, setOutputFormat] = useState(FORMAT_MAP[typeFile].options[0])

	const formats = FORMAT_MAP[typeFile]

	return (
		<div className="rounded-xl">
			<div className="bg-primary-foreground border-primary/40 shadow-primary rounded-lg border p-4 shadow-xs">
				<div className="flex items-center gap-3">
					<div className="flex-1">
						<p className="text-secondary-foreground mb-1.5 text-sm font-bold tracking-wide">FROM</p>
						<div className="border-primary text-secondary-foreground inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium">
							{formats.icon}
							{formats.from}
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
							{formats.options.map(fmt => (
								<option key={fmt} value={fmt}>
									{fmt}
								</option>
							))}
						</select>
					</div>
				</div>

				<div className="border-primary mt-4 flex justify-end border-t pt-4">
					<button
						onClick={() => onConvert}
						className="border-primary hover:bg-primary/80 bg-primary text-primary-foreground flex cursor-pointer items-center gap-2 rounded-md border px-4 py-1.5 text-sm font-bold transition-colors">
						Convert <ArrowRightIcon />
					</button>
				</div>
			</div>
		</div>
	)
}
