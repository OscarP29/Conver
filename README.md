<div align="center"> <img src="https://capsule-render.vercel.app/api?type=venom&height=300&color=e6067a&text=CONVER&section=header&reversal=false&textBg=false&strokeWidth=0&stroke=0&fontSize=80&desc=Quick%20and%20simple%20conversion&descAlignY=64&fontColor=fff"/> </div> <p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=fff&color=e6067a" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=fff&color=1e1e1e" />
  <img src="https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=fff&color=e6067a" />
  <img src="https://img.shields.io/badge/Tauri-24C8DB?style=for-the-badge&logo=Tauri&logoColor=fff&color=1e1e1e
" />
</p>

---

## ¿Qué es Conver?

**Conver** es una aplicación de escritorio que convierte archivos entre distintos formatos sin depender de servicios en la nube. Todo el procesamiento ocurre **localmente en tu máquina**, garantizando privacidad y velocidad.

Internamente orquesta dos de las herramientas de conversión más potentes del ecosistema open source:

| Herramienta | Uso                                                   |
| ----------- | ----------------------------------------------------- |
| **ffmpeg**  | Conversión de video, audio e imágenes                 |
| **pandoc**  | Conversión de documentos (Markdown, DOCX, HTML, etc.) |

La interfaz está construida con **React + TypeScript** y el backend nativo con **Rust** a través de **Tauri**.

---

## Instalación y Desarrollo

### Prerrequisitos

Asegúrate de tener las siguientes herramientas instaladas antes de comenzar:

| Herramienta | Versión mínima |
| ----------- | -------------- |
| Node.js     | 18+            |
| Rust        | 1.77+          |

### Clonar y configurar

```bash
# Clonar el repositorio
git clone https://github.com/OscarP29/Conver
cd Conver

# Instalar dependencias de Node
npm install
```

### Correr en desarrollo

```bash
npm run tauri dev
```

> Esto abre la ventana nativa con HMR de Vite activo. Los cambios en `src/` se reflejan al instante; los cambios en `src-tauri/src/` recompilan el binario Rust.

### Compilar para producción

```bash
npm run tauri build
```

> El instalador se genera en `src-tauri/target/release/bundle/`.

---

## Herramientas Externas

Conver requiere `ffmpeg` y `pandoc` instalados en el sistema. Puedes descargarlos desde sus páginas oficiales:

| Dependencia | Sitio oficial                     |
| ----------- | --------------------------------- |
| Pandoc      | [pandoc.org](https://pandoc.org/) |
| FFmpeg      | [ffmpeg.org](https://ffmpeg.org/) |

> **Nota:** Al iniciar, Conver verifica la disponibilidad de estas herramientas mediante `check_deps`. Si alguna no está instalada, la aplicación intentará instalarla automáticamente. Estas instalaciones estaran ubicadas en `Appdata/Roaming/com.conver/bin`

---

## Guía de Contribución

¡Las contribuciones son bienvenidas! Sigue estos pasos para colaborar:

**1. Haz un fork del repositorio**

Haz clic en **Fork** en la esquina superior derecha para crear una copia en tu cuenta de GitHub.

**2. Clona tu fork**

```bash
git clone https://github.com/TU-USUARIO/Conver.git
cd Conver
```

**3. Crea una nueva rama**

```bash
git checkout -b feature/nueva-funcion
```

**4. Realiza tus cambios**

Aplica las modificaciones que quieras y asegúrate de que el proyecto siga funcionando correctamente.

**5. Guarda los cambios**

```bash
git add .
git commit -m "feat: agrega nueva funcionalidad"
```

**6. Sube los cambios**

```bash
git push origin feature/nueva-funcion
```

**7. Abre un Pull Request**

Ve a GitHub y crea un **Pull Request** describiendo claramente los cambios realizados y el problema que resuelven.

<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&height=300&color=e6067a&text=Conver&section=footer&desc=Made%20with%20love&descAlignY=64&fontColor=fff"/>
</div>
