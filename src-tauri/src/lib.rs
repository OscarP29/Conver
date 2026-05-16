use std::process::Command;

use crate::dependencies::dep_path;

mod dependencies;
// function in charge of converting files using ffmpeg, receives the input file and the output file
#[tauri::command]
async fn convert_ffmpeg(
    app: tauri::AppHandle,
    input: String,
    output: String,
) -> Result<String, String> {
    let ffmpeg = dep_path(&app, "ffmpeg").ok_or("ffmpeg not found")?;
    let result = tokio::process::Command::new(&ffmpeg)
        .args(["-i", &input, &output])
        .output()
        .await
        .map_err(|e| e.to_string())?;

    if result.status.success() {
        Ok("Conversion Completed".into())
    } else {
        Err(String::from_utf8_lossy(&result.stderr).to_string())
    }
}
// function in charge of converting files using pandoc, receives the input file and the output file
#[tauri::command]
async fn convert_pandoc(
    app: tauri::AppHandle,
    input: String,
    output: String,
) -> Result<String, String> {
    let pandoc = dep_path(&app, "pandoc").ok_or("pandoc not found")?;
    let result = tokio::process::Command::new(&pandoc)
        .args([&input, "-o", &output])
        .output()
        .await
        .map_err(|e| e.to_string())?;

    if result.status.success() {
        Ok("Conversion Completed".into())
    } else {
        Err(String::from_utf8_lossy(&result.stderr).to_string())
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            convert_ffmpeg,
            convert_pandoc,
            dependencies::check_deps,
            dependencies::ensure_ffmpeg,
            dependencies::ensure_pandoc,
            dependencies::ensure_all_deps,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
