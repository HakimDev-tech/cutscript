# CutScript — Montage automatique « Zero-Upload » (Export XML / EDL)

CutScript détecte automatiquement les silences dans vos fichiers audio et vidéo **100 % localement dans le navigateur** (WebAudio API + Canvas), sans aucun envoi sur serveur et sans coût d'infrastructure.

Au lieu d'exporter des vidéos lourdes, CutScript génère un fichier timeline léger (< 50 Ko) prêt à être glissé dans **DaVinci Resolve**, **Final Cut Pro**, **Adobe Premiere Pro** ou **CapCut**.

## Fonctionnalités

- **Analyse 100 % locale** : décodage audio en RAM via `AudioContext.decodeAudioData` (MP4, MOV, WebM, WAV, MP3, M4A).
- **Réglages en temps réel** : seuil de silence (dB), durée minimale du silence (ms), marge de respiration / padding (ms) avec fusion automatique des segments proches.
- **Aperçu Auto-Skip** : lecture audio/vidéo qui saute automatiquement les silences détectés pour valider le rythme avant export.
- **Contrôle par segment** : écoute directe d'un segment ou exclusion manuelle en un clic (`eye` / `eye-off`).
- **Export multi-logiciels (24 / 25 / 30 / 50 / 60 fps)** :
  - `.fcpxml` (v1.9 — DaVinci Resolve & Final Cut Pro)
  - `.xml` (XMEML v5 — Adobe Premiere Pro & CapCut)
  - `.edl` (CMX 3600 universel)

## Déploiement gratuit à 0 $ (GitHub Pages)

1. Ouvre **Settings → Pages** sur ce dépôt.
2. Sous **Build and deployment**, choisis `Deploy from a branch`, sélectionne `main` et `/ (root)`, puis clique sur **Save**.
3. Ton application sera en ligne gratuitement à l'adresse :
   `https://hakimdev-tech.github.io/cutscript/`
