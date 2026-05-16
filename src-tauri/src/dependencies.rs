use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Emitter, Manager};

//these are objects, you can say similar to typescript but if they are instantiated
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DepStatus {
    pub name: String,
    pub found: bool,
    pub path: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DownloadProgress {
    pub dep: String,
    pub downloaded_bytes: u64,
    pub total_bytes: u64,
    pub percent: f64,
    pub status: String,
}
//URL of the dependencies
const FFMPEG_URL: &str =
    "https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip";

const PANDOC_URL: &str =
    "https://github.com/jgm/pandoc/releases/download/3.6.4/pandoc-3.6.4-windows-x86_64.zip";

//function that returns the address of the bin folder of the app
pub fn bin_dir(app: &AppHandle) -> PathBuf {
    app.path()
        .app_data_dir()
        .expect("Could not get AppData")
        .join("bin")
}
//function that is responsible for verifying if the dependency is located in the app folder or in the system path
pub fn is_dep_available(app: &AppHandle, name: &str) -> DepStatus {
    let local = bin_dir(app).join(format!("{}.exe", name));
    if local.exists() {
        return DepStatus {
            name: name.to_string(),
            found: true,
            path: Some(local.to_string_lossy().to_string()),
        };
    }
    //check if it is in the system path
    if let Ok(path) = which::which(name) {
        return DepStatus {
            name: name.to_string(),
            found: true,
            path: Some(path.to_string_lossy().to_string()),
        };
    }

    DepStatus {
        name: name.to_string(),
        found: false,
        path: None,
    }
}
//function that is a tauri command. used to see if all dependencies are installed
#[tauri::command]
pub async fn check_deps(app: AppHandle) -> Vec<DepStatus> {
    vec![
        is_dep_available(&app, "ffmpeg"),
        is_dep_available(&app, "pandoc"),
    ]
}
//function responsible for downloading the dependencies and coordinating their extraction.
//Receives parameters such as the name of the dependency,
//the LINK to download the dependency, and the path of the exe inside the zip for extraction
async fn download_dep(
    app: AppHandle,
    dep_name: &str,
    url: &str,
    path_exe: &str,
) -> Result<PathBuf, String> {
    let dir = bin_dir(&app);
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;

    let dest_exe = dir.join(format!("{}.exe", dep_name));

    //if the dependency already exists, skip download and return the existing path.
    if dest_exe.exists() {
        return Ok(dest_exe);
    }
    //sends a progress event to the frontend.
    emit_progress(&app, dep_name, 0, 0, "downloading");

    //creates an HTTP client with a custom user agent.
    let client = reqwest::Client::builder()
        .user_agent("tauri-app/1.0")
        .build()
        .map_err(|e| e.to_string())?;
    //sends the GET request to download the ZIP file.
    let response = client
        .get(url)
        .send()
        .await
        .map_err(|e| format!("Error de red: {e}"))?;

    let total = response.content_length().unwrap_or(0);
    let mut downloaded: u64 = 0;

    //buffer that stores the downloaded ZIP bytes in memory.
    let mut bytes: Vec<u8> = if total > 0 {
        Vec::with_capacity(total as usize)
    } else {
        Vec::new()
    };

    let mut stream = response;
    use futures_util::StreamExt;
    let mut byte_stream = stream.bytes_stream();

    //reads the download chunk by chunk, Handles possible network/transmission errors, and Outputs the download progress
    while let Some(chunk) = byte_stream.next().await {
        let chunk = chunk.map_err(|e| e.to_string())?;
        downloaded += chunk.len() as u64;
        bytes.extend_from_slice(&chunk);

        emit_progress(&app, dep_name, downloaded, total, "downloading");
    }

    emit_progress(&app, dep_name, downloaded, total, "extracting");

    let exe_bytes =
        extract_from_zip(&bytes, path_exe).map_err(|e| format!("Error extrayendo ZIP: {e}"))?;

    fs::write(&dest_exe, &exe_bytes).map_err(|e| e.to_string())?;

    emit_progress(&app, dep_name, downloaded, total, "done");

    Ok(dest_exe)
}
//the function is responsible for extracting a specific file, it receives parameters such as the zip and the path of the file to be extracted within the zp.
fn extract_from_zip(zip_bytes: &[u8], inner_path: &str) -> Result<Vec<u8>, String> {
    use std::io::{Cursor, Read};
    use zip::ZipArchive;

    let cursor = Cursor::new(zip_bytes);
    let mut archive = ZipArchive::new(cursor).map_err(|e| e.to_string())?;
    //searches through all files inside the ZIP.
    let index = (0..archive.len()).find(|&i| {
        archive
            .by_index(i)
            .map(|f| {
                let name = f.name().replace('\\', "/");
                name == inner_path
                    || name.ends_with(&format!("/{}", inner_path.split('/').last().unwrap_or("")))
            })
            .unwrap_or(false)
    });

    let idx = index.ok_or_else(|| format!("'{}' no encontrado en el ZIP", inner_path))?;

    let mut file = archive.by_index(idx).map_err(|e| e.to_string())?;
    let mut buf = Vec::new();
    file.read_to_end(&mut buf).map_err(|e| e.to_string())?;
    Ok(buf)
}
//function that sends download progress events
fn emit_progress(app: &AppHandle, dep: &str, downloaded: u64, total: u64, status: &str) {
    let percent = if total > 0 {
        (downloaded as f64 / total as f64) * 100.0
    } else {
        0.0
    };

    let _ = app.emit(
        "dep:progress",
        DownloadProgress {
            dep: dep.to_string(),
            downloaded_bytes: downloaded,
            total_bytes: total,
            percent,
            status: status.to_string(),
        },
    );
}
//this function is a tauri command that is responsible for downloading the ffmpeg dependency
#[tauri::command]
pub async fn ensure_ffmpeg(app: AppHandle) -> Result<String, String> {
    if is_dep_available(&app, "ffmpeg").found {
        return Ok("ffmpeg ya estaba disponible".to_string());
    }

    let path = download_dep(app, "ffmpeg", FFMPEG_URL, "bin/ffmpeg.exe").await?;

    Ok(path.to_string_lossy().to_string())
}
//this function is a tauri command that is responsible for downloading the pandoc dependency
#[tauri::command]
pub async fn ensure_pandoc(app: AppHandle) -> Result<String, String> {
    if is_dep_available(&app, "pandoc").found {
        return Ok("pandoc ya estaba disponible".to_string());
    }

    let path = download_dep(app, "pandoc", PANDOC_URL, "pandoc.exe").await?;

    Ok(path.to_string_lossy().to_string())
}
//this function is a tauri command that is responsible for verifying if all the dependencies are installed and installing them if this is not the case
#[tauri::command]
pub async fn ensure_all_deps(app: AppHandle) -> Result<Vec<DepStatus>, String> {
    if !is_dep_available(&app, "ffmpeg").found {
        ensure_ffmpeg(app.clone()).await?;
    }
    if !is_dep_available(&app, "pandoc").found {
        ensure_pandoc(app.clone()).await?;
    }
    Ok(check_deps(app).await)
}
// eturns the path of a dependency if it exists.
pub fn dep_path(app: &AppHandle, name: &str) -> Option<PathBuf> {
    let status = is_dep_available(app, name);
    status.path.map(PathBuf::from)
}
