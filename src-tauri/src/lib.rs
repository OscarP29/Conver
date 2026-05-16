mod converts;
mod dependencies;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            converts::convert_ffmpeg,
            converts::convert_pandoc,
            dependencies::check_deps,
            dependencies::ensure_ffmpeg,
            dependencies::ensure_pandoc,
            dependencies::ensure_all_deps,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
