<div align="center"> <img src="public/logo.png"/> </div> <p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=fff&color=e6067a" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=fff&color=1e1e1e" />
  <img src="https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=fff&color=e6067a" />
  <img src="https://img.shields.io/badge/Tauri-24C8DB?style=for-the-badge&logo=Tauri&logoColor=fff&color=1e1e1e
" />
</p>

---

## What is Conver?

**Conver** is a desktop application that converts files between different formats without relying on cloud services. All processing happens **locally on your machine**, ensuring privacy and speed.

Internally it orchestrates two of the most powerful conversion tools in the open source ecosystem:

| Tool       | Usage                                            |
| ---------- | ------------------------------------------------ |
| **ffmpeg** | Video, audio and image conversion                |
| **pandoc** | Document conversion (Markdown, DOCX, HTML, etc.) |

The interface is built with **React + TypeScript** and the native backend with **Rust** via **Tauri**.

---

## Installation and Development

### Prerequisites

Make sure you have the following tools installed before getting started:

| Tool    | Minimum version |
| ------- | --------------- |
| Node.js | 18+             |
| Rust    | 1.77+           |

### Clone and set up

```bash
# Clone the repository
git clone https://github.com/OscarP29/Conver
cd Conver

# Install Node dependencies
npm install
```

### Run in development

```bash
npm run tauri dev
```

> This opens the native window with Vite's HMR active. Changes in `src/` are reflected instantly; changes in `src-tauri/src/` recompile the Rust binary.

### Build for production

```bash
npm run tauri build
```

> The installer is generated in `src-tauri/target/release/bundle/`.

---

## External Tools

Conver requires `ffmpeg` and `pandoc` installed on the system. You can download them from their official pages:

| Dependency | Official site                     |
| ---------- | --------------------------------- |
| Pandoc     | [pandoc.org](https://pandoc.org/) |
| FFmpeg     | [ffmpeg.org](https://ffmpeg.org/) |

> **Note:** On startup, Conver checks the availability of these tools via `check_deps`. If any is not installed, the application will attempt to install it automatically. These installations will be located in `Appdata/Roaming/com.conver/bin`

---

## Contribution Guide

Contributions are welcome! Follow these steps to collaborate:

**1. Fork the repository**

Click **Fork** in the upper right corner to create a copy in your GitHub account.

**2. Clone your fork**

```bash
git clone https://github.com/YOUR-USERNAME/Conver.git
cd Conver
```

**3. Create a new branch**

```bash
git checkout -b feature/new-feature
```

**4. Make your changes**

Apply the modifications you want and make sure the project still works correctly.

**5. Save your changes**

```bash
git add .
git commit -m "feat: add new functionality"
```

**6. Push your changes**

```bash
git push origin feature/new-feature
```

**7. Open a Pull Request**

Go to GitHub and create a **Pull Request** clearly describing the changes made and the problem they solve.

<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&height=300&color=e6067a&text=Conver&section=footer&desc=Made%20with%20love&descAlignY=64&fontColor=fff"/>
</div>
