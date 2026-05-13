export const FILE_TYPES = {
	image: ["png", "jpg", "jpeg", "webp", "gif", "bmp", "tiff", "ico", "avif"],

	video: [
		"mp4",
		"mkv",
		"avi",
		"mov",
		"webm",
		"flv",
		"wmv",
		"mpeg",
		"mpg",
		"3gp",
		"m4v",
		"mp3",
		"wav",
		"ogg",
		"flac",
		"aac",
		"m4a",
	],

	audio: ["mp3", "wav", "ogg", "flac", "aac", "m4a", "wma", "aiff", "opus"],

	document: ["pdf", "doc", "docx", "md", "txt"],
} satisfies Record<string, string[]>

export type FileType = keyof typeof FILE_TYPES

export interface DepStatus {
	name: string
	found: boolean
	path: string | null
}

export interface DownloadProgress {
	dep: string
	downloaded_bytes: number
	total_bytes: number
	percent: number
	status: "downloading" | "extracting" | "done" | "error"
}
