export default function formatMB(percent: number, totalBytes: number) {
	const currentMB = ((percent / 100) * totalBytes) / (1024 * 1024)
	const totalMB = totalBytes / (1024 * 1024)

	return `${currentMB.toFixed(1)} / ${totalMB.toFixed(1)} MB`
}
