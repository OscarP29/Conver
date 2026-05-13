import { FileTextIcon, ImageIcon, MusicIcon, VideoIcon, XIcon } from "lucide-react"

type FileType = "video" | "audio" | "image" | "doc"

const ICONS_MAP = {
	audio: <MusicIcon className="h-5 w-5" />,
	video: <VideoIcon className="h-5 w-5" />,
	image: <ImageIcon className="h-5 w-5" />,
	doc: <FileTextIcon className="h-5 w-5" />,
}

interface SelectedFileProps {
	typeFile: FileType
	nameFile: string
	deleteFile: () => void
}

export default function SelectedFile({ nameFile, typeFile, deleteFile }: SelectedFileProps) {
	return (
		<div className="border-primary/40 shadow-primary flex items-center gap-3 rounded-lg border bg-white px-4 py-3 shadow-xs">
			<div className="bg-muted border-primary/40 text-primary-foreground bg-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-md border">
				{ICONS_MAP[typeFile]}
			</div>

			<p className="text-secondary-foreground text-md flex-1 truncate font-medium">{nameFile}</p>

			<button
				onClick={deleteFile}
				aria-label="Remove file"
				className="text-secondary-foreground hover:text-primary-foreground hover:bg-primary flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors">
				<XIcon className="h-4 w-4" />
			</button>
		</div>
	)
}
