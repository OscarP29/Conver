export const FILE_TYPES = {
	image: ["png", "jpg", "jpeg", "webp", "gif"],
	video: ["mp4", "avi", "mkv", "mov", "mp3"],
	audio: ["mp3", "wav", "ogg", "flac"],
	document: ["pdf", "doc", "docx", "md", "txt"],
} satisfies Record<string, string[]>

export type FileType = keyof typeof FILE_TYPES
