<div align="center">

  <div style="display: flex; align-items: center; justify-content: center;">
    <img src="img/barymusic-animated.svg" alt="Animated BaryMusic logo" style="height: 128px; width: 128px;">
  </div>
  <h1>BaryMusic</h1>
  <p>
    <a href="#windows"><img src="https://img.shields.io/badge/windows-portable-0078D6?logo=windows&logoColor=white"></a>
    <a href="#docker"><img src="https://img.shields.io/badge/docker-image-2496ED?logo=docker&logoColor=white"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0-green"></a>
    <img src="https://img.shields.io/badge/version-1.1-blue">
  </p>
  <p><b>Manage your sheet music, chords, lyrics, and setlists - with live lyrics display on external screens.</b></p>
  <p>
    <a href="#features">Features</a> ·
    <a href="https://github.com/barypia/barymusic/releases">Windows</a> ·
    <a href="https://hub.docker.com/repository/docker/barypia/barymusic/general">Docker</a> ·
    <a href="README_PL.md">Polski</a>
  </p>
</div>

<p align="center">
  <img src="img/demo.webp" alt="BaryMusic in action: the operator picks lyrics sections and they appear on the audience screen">
</p>

---
## About
BaryMusic keeps your band's songs in one place. Follow sheet music and chords on your own device while the lyrics appear on a TV or projector. 

BaryMusic runs on your own computer or server, so your library stays with you. Use the portable Windows version or Docker. For bands, choirs, ensembles, music teachers and solo performers.

## Features
- Sheet music, lyrics and chords with transposition
- Live lyrics on external displays through built-in channels
- Setlists and a queue for running a performance
- MP3 recordings with lyrics sections timed to them
- Import and export in .BARYMUSIC, OpenLyrics and ChordPro formats

<details>
<summary><b>All features</b></summary>

### Songs
- Add songs to the library easily
- Powerful search and filtering for your song library
- Add lyrics with sections and repeats
- Insert chords directly into lyrics
- Upload your own sheet music, with support for SVG files and raster formats
- Transpose chords on the fly
- Attach MP3 recordings and time lyrics sections to them
- Set a sheet position for each lyrics section
- Import and export songs as ChordPro, OpenLyrics or .BARYMUSIC files
### Setlists
- Organize songs into setlists for live performances
- Group songs and text sections inside setlists
- Reorder items and build a running sequence for live use
### Channels
- Show lyrics on external screens in real time
- Connect presenters and viewers through a built-in channel system
- Sync display settings across connected devices
### Interface
- Easy-to-use interface designed for live work
- Fast navigation between songs, setlists and queue
- Use both a visual editor and a JSON editor for lyrics and setlists
### Multi-user support
- Support multiple users with individual accounts
- Keep songs and setlists public or private
- Control who can add or manage content

</details>

---
## Screenshots
| Sheet music, chords and lyrics | Audience screen |
| --- | --- |
| ![Main interface with sheet music and chords](img/main_ui.png) | ![Lyrics on the audience screen](img/output.png) |
| Setlist and queue | Lyrics editor |
| ![Setlist and queue](img/setlist.png) | ![Lyrics editor](img/lyrics_editor.png) |
---
## Installation
### Windows

Download the `BaryMusic-1.1-windows-x64.zip` file from the [latest release](https://github.com/barypia/barymusic/releases/tag/v1.1), unpack it, then double-click `Start BaryMusic`.

Windows releases are built from this repository and published together with an SHA-256 checksum.

On the first launch, choose a language and configure a few basic settings. You can change them at any time by double-clicking `Change Settings`.

App data is stored outside the unpacked application, in `%LOCALAPPDATA%\BaryMusic\`.
The launcher automatically creates the server configuration file at
`%LOCALAPPDATA%\BaryMusic\config\.env`. The launcher sets the listening address
and port according to the choices made during initial setup, so you do not need
to copy `server/.env.example` into the Windows release.
 
### Docker
 
The image is available on [Docker Hub](https://hub.docker.com/repository/docker/barypia/barymusic/general).  
  
Run BaryMusic with local access only: 
 
```bash
docker run \
  -p 127.0.0.1:3000:3000 \
  -v barymusic_data:/var/lib/barymusic \
  barypia/barymusic
```

To make it available to other devices on your local network:
```bash
docker run \
  -p 0.0.0.0:3000:3000 \
  -v barymusic_data:/var/lib/barymusic \
  barypia/barymusic
```

The container always listens on `0.0.0.0`. Local/LAN access is controlled by the host-side Docker port binding. LAN mode should only be used on a trusted network and may require allowing Docker through the host firewall. 

BaryMusic uses SQLite, so Docker and Kubernetes deployments should run as a single instance.

You can pass environment variables with `-e`, for example:

```bash
docker run \
  -p 127.0.0.1:3000:3000 \
  -v barymusic_data:/var/lib/barymusic \
  -e ALLOW_ALL_USERS_TO_ADD_SONGS=false \
  barypia/barymusic
```

Available environment variables:
 
| Variable                       | Default                 | Description                      |
| -                              | -                       | -                                |
| `ADMINS`                       | _(none)_                | Comma-separated list of admins                           |
| `CAN_ADD_SONGS`                | _(none)_ | Comma-separated list of users allowed to add songs besides admins |
| `ALLOW_ALL_USERS_TO_ADD_SONGS` | `true` | Allow all users to add songs |
| `ALLOW_REGISTRATION` | `true` | Allow new account registration |
| `CORS_ORIGIN`             | `http://localhost:3000` | Frontend URL for CORS                  |
| `HOST`                    | `127.0.0.1` (`0.0.0.0` in Docker) | Address the Node.js server listens on |
| `PORT`                    | `3000`                  | Service port  |
| `BARYMUSIC_HOME`          | _(unset)_               | Root containing `config`, `data`, and `logs`; set automatically in Docker and Windows releases |

In Docker, variables passed with `-e` or `--env-file` take precedence over values stored in `/var/lib/barymusic/config/.env`. Do not pass the local `server/.env` unchanged as a Docker `--env-file`: the container must listen on `HOST=0.0.0.0` for port mapping to work.

Set `BARYMUSIC_HOME` in the process environment before starting the application, not inside `.env`, because this variable determines the location of the `.env` file itself.

---

## Development
 
Requirements: **Node.js 22 or newer**
 
```bash
cd server
npm install
node barymusic.js
# Open http://localhost:3000
```
 
#### Tailwind CLI (in the second terminal)
 
```bash
cd frontend
npx @tailwindcss/cli -i styles.css -o vendor/tailwind/tailwind.css --watch
```

App data is stored in the `server` directory.

For local configuration, copy the example file and adjust its values as needed:

```powershell
Copy-Item server/.env.example server/.env
```

On macOS or Linux, use `cp server/.env.example server/.env`. The local `.env` file is ignored by Git and should not be committed. Variables set directly in the process environment take precedence over values from this file.

### Building the Windows Portable:

```powershell
.\scripts\build-windows-portable.ps1
```

### Building the Docker image:
Requirements: **Docker, Git, Node.js 22 or newer**

```bash
node scripts/build-docker.js --tag barymusic:local .
```

The wrapper generates the build metadata and passes only the commit hash and dirty state to Docker; This command builds locally and does not publish the image.

---
 
### License
 
This project is licensed under **GPL-3.0**. See the [`LICENSE`](https://github.com/barypia/barymusic/blob/main/LICENSE) file for details.
