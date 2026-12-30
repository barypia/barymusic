<div align="center">

  <div style="display: flex; align-items: center; justify-content: center;">
    <img src="img/barymusic-animated.svg" alt="Animated BaryMusic logo" style="height: 128px; width: 128px;">
  </div>
  <h1>BaryMusic</h1>
  <p>
    <a href="#windows"><img alt="Windows: portable" src="https://img.shields.io/badge/windows-portable-0078D6?logo=windows&logoColor=white"></a>
    <a href="#docker"><img alt="Docker: obraz" src="https://img.shields.io/badge/docker-image-2496ED?logo=docker&logoColor=white"></a>
    <a href="LICENSE"><img alt="Licencja: GPL-3.0-or-later" src="https://img.shields.io/badge/license-GPL--3.0--or--later-green"></a>
    <img alt="Wersja: 1.1" src="https://img.shields.io/badge/version-1.1-blue">
  </p>
  <p><b>Zarządzaj nutami, akordami, tekstami i setlistami - z wyświetlaniem tekstu na żywo na zewnętrznych ekranach.</b></p>
  <p>
    <a href="#funkcje">Funkcje</a> ·
    <a href="https://github.com/barypia/barymusic/releases">Windows</a> ·
    <a href="https://hub.docker.com/repository/docker/barypia/barymusic/general">Docker</a> ·
    <a href="README.md">English</a>
  </p>
</div>

<p align="center">
  <img src="img/demo.webp" alt="BaryMusic w działaniu: prowadzący wybiera sekcje tekstu, które pojawiają się na ekranie publiczności">
</p>

---
## O aplikacji
BaryMusic trzyma utwory Twojego zespołu w jednym miejscu. Nuty i akordy masz na swoim urządzeniu, a tekst wyświetla się na telewizorze lub projektorze.

BaryMusic działa na Twoim komputerze lub serwerze, więc biblioteka zostaje u Ciebie. Możesz użyć przenośnej wersji na Windows albo Dockera. Dla zespołów, chórów, orkiestr, nauczycieli muzyki i solistów.

## Funkcje
- Nuty, tekst i akordy z transpozycją
- Tekst na żywo na zewnętrznych ekranach przez wbudowane kanały
- Setlisty i kolejka do prowadzenia występu
- Nagrania MP3 z sekcjami tekstu przypisanymi w czasie
- Import i eksport w formatach .BARYMUSIC, OpenLyrics oraz ChordPro 

<details>
<summary><b>Więcej funkcji</b></summary>

### Utwory
- Wyszukiwarka oraz filtry po widoczności, osobie dodającej oraz metadanych
- Tekst podzielony na sekcje, np. zwrotkę, refren i mostek, ze wsparciem dla powtórzeń
- Akordy wpisywane bezpośrednio w tekst, np. `[Am]`
- Nuty jako SVG lub obraz rastrowy
- Pozycja nut zapisana dla każdej sekcji tekstu
- Wizualny i JSON-owy edytor tekstu

### Setlisty
- Utwory i wstawki tekstowe, np. przerwa, ułożone w grupy
- Zmiana kolejności przeciąganiem
- Wizualny i JSON-owy edytor setlist

### Ekran odbiorcy
- Dostosowywanie czcionki, koloru tekstu i tła, wyrównania oraz marginesów
- Synchronizacja ustawień wyświetlania między połączonymi urządzeniami

### Użytkownicy i administracja
- Indywidualne konta oraz publiczne lub prywatne utwory i setlisty
- Administrator decyduje o rejestracji i o tym, kto może dodawać utwory
- Pełna kopia zapasowa użytkowników, biblioteki, ustawień i multimediów

### Interfejs
- Język polski i angielski

</details>

---
## Zrzuty ekranu
| Nuty, akordy i tekst | Ekran publiczności |
| --- | --- |
| ![Główny interfejs z nutami i akordami](img/main_ui.png) | ![Tekst na ekranie publiczności](img/output.png) |
| Setlista i kolejka | Edytor tekstu |
| ![Setlista i kolejka](img/setlist.png) | ![Edytor tekstu](img/lyrics_editor.png) |
---
## Instalacja
### Windows

Pobierz plik `BaryMusic-1.1-windows-x64.zip` z [najnowszego wydania](https://github.com/barypia/barymusic/releases/tag/v1.1), rozpakuj, a następnie kliknij dwukrotnie `Start BaryMusic.bat`.  

Wydania na Windows są tworzone w tym repozytorium i publikowane razem z sumą SHA-256.

Przy pierwszym uruchomieniu wybierz język i skonfiguruj kilka podstawowych ustawień. Możesz je zmienić w każdej chwili klikając podwójnie `Change Settings`.

Dane aplikacji są przechowywane poza rozpakowaną aplikacją, w `%LOCALAPPDATA%\BaryMusic\`.
Launcher automatycznie tworzy plik konfiguracji serwera
`%LOCALAPPDATA%\BaryMusic\config\.env`. Adres nasłuchiwania i port są ustawiane
przez launcher zgodnie z wyborem dokonanym przy pierwszym uruchomieniu, więc nie
trzeba kopiować `server/.env.example` do wydania Windows.
 
### Docker
 
Obraz jest dostępny na [Docker Hub](https://hub.docker.com/repository/docker/barypia/barymusic/general).  
  
Uruchom BaryMusic tylko z dostępem lokalnym:
 
```bash
docker run \
  -p 127.0.0.1:3000:3000 \
  -v barymusic_data:/var/lib/barymusic \
  barypia/barymusic
```

Aby udostępnić BaryMusic innym urządzeniom w Twojej sieci lokalnej:
```bash
docker run \
  -p 0.0.0.0:3000:3000 \
  -v barymusic_data:/var/lib/barymusic \
  barypia/barymusic
```

Kontener zawsze nasłuchuje na `0.0.0.0`. Dostęp lokalny/LAN jest kontrolowany przez mapowanie portu po stronie hosta w Dockerze. Tryb LAN powinien być używany tylko w zaufanej sieci i może wymagać zezwolenia dla Dockera w zaporze systemowej hosta.  

BaryMusic używa SQLite, więc deploymenty Docker / Kubernetes powinny być uruchomione jako jedna instancja.

Zmienne środowiskowe możesz przekazywać przez `-e`, na przykład:

```bash
docker run \
  -p 127.0.0.1:3000:3000 \
  -v barymusic_data:/var/lib/barymusic \
  -e ALLOW_ALL_USERS_TO_ADD_SONGS=false \
  barypia/barymusic
```

Dostępne zmienne środowiskowe:
 
| Zmienna                       | Domyślnie                 | Opis                      |
| -                              | -                       | -                                |
| `ADMINS`                       | _(brak)_                | Lista administratorów oddzielonych przecinkami                           |
| `CAN_ADD_SONGS`                | _(brak)_ | Lista użytkowników, którzy oprócz administratorów mogą dodawać utwory, oddzieleni przecinkami  |
| `ALLOW_ALL_USERS_TO_ADD_SONGS` | `true` | Pozwala wszystkim użytkownikom dodawać utwory |
| `ALLOW_REGISTRATION` | `true` | Pozwala na rejestrację nowych użytkowników |
| `CORS_ORIGIN`             | `http://localhost:3000` | URL frontendu dla CORS                  |
| `HOST`                    | `127.0.0.1` (`0.0.0.0` w Dockerze) | Adres, na którym nasłuchuje serwer Node.js |
| `PORT`                    | `3000`                  | Port usługi  |
| `BARYMUSIC_HOME`          | _(brak)_  | Katalog główny zawierający `config`, `data` i `logs`; ustawiany automatycznie w Dockerze i wydaniu Windows |

W Dockerze zmienne przekazane przez `-e` lub `--env-file` mają pierwszeństwo nad wartościami zapisanymi w `/var/lib/barymusic/config/.env`. Nie przekazuj lokalnego `server/.env` bez zmian jako dockerowego `--env-file`: kontener musi nasłuchiwać na `HOST=0.0.0.0`, aby mapowanie portów działało.

`BARYMUSIC_HOME` należy ustawić w środowisku procesu przed uruchomieniem aplikacji, a nie wewnątrz `.env`, ponieważ ta zmienna określa położenie samego pliku `.env`.

---
 
## Development
 
Wymagania: **Node.js 22 lub nowszy**
 
```bash
cd server
npm install
node barymusic.js
# Otwórz http://localhost:3000
```
 
#### Tailwind CLI (w drugim terminalu)
 
```bash
cd frontend
npx @tailwindcss/cli -i styles.css -o vendor/tailwind/tailwind.css --watch
```

Dane aplikacji są przechowywane w folderze `server`.

Skopiuj przykładową konfigurację przed pierwszym uruchomieniem i dostosuj ją w razie potrzeby:

```powershell
Copy-Item server/.env.example server/.env
```

W systemie macOS lub Linux użyj `cp server/.env.example server/.env`. Lokalny plik `server/.env` jest ignorowany przez Git i nie powinien być commitowany. Zmienne ustawione bezpośrednio w środowisku procesu mają pierwszeństwo nad wartościami z tego pliku.

### Budowanie Windows Portable:

```powershell
.\scripts\build-windows-portable.ps1
```

### Budowanie obrazu Docker:
Wymagania: **Docker, Git, Node.js 22 lub nowszy**

```bash
node scripts/build-docker.js --tag barymusic:local .
```

Wrapper generuje metadane buildu i przekazuje do Dockera tylko hash commitu oraz stan dirty; to polecenie buduje obraz lokalnie i niczego nie publikuje.

---
 
### Licencja
 
Ten projekt jest udostępniony na licencji **GPL-3.0-or-later**. Szczegóły znajdziesz w pliku [`LICENSE`](https://github.com/barypia/barymusic/blob/main/LICENSE).

Utwory widoczne na zrzutach ekranu i w animacji pochodzą ze zbioru [The Public Domain Song Anthology](https://doi.org/10.32881/book2) (CC0 1.0).
