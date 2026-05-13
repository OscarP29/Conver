import { FILE_TYPES, FileType } from "../types/typeFile"

export function getExtension(extension: string): FileType {
	const extensionLower = extension.toLowerCase()
	for (const [type, extensions] of Object.entries(FILE_TYPES)) {
		if (extensions.includes(extensionLower)) {
			return type as FileType
		}
	}

	return "document"
}
