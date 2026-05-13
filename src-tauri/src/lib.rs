use std::process::Command;
mod dependencies;

#[tauri::command]
fn convert_ffmpeg(input: String, output: String) -> Result<String, String> {
    let command = Command::new("ffmpeg")
        .args(["-i", &input, &output])
        .output();
    match command {
        Ok(output_process) => {
            if output_process.status.success() {
                Ok("Conversion Completed".into())
            } else {
                Err(String::from_utf8_lossy(&output_process.stderr).to_string())
            }
        }
        Err(err) => Err(err.to_string()),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            convert_ffmpeg,
            dependencies::check_deps,
            dependencies::ensure_ffmpeg,
            dependencies::ensure_pandoc,
            dependencies::ensure_all_deps,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
