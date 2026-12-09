# Poysha download page

The public page people get the Poysha APK from:
<https://mikdad00000.github.io/poysha-app/>

The app's source lives in a private repository. This one holds the landing
page and the release files, nothing else.

## What is here

| File | Why |
|---|---|
| `index.html` | The page. The phone on it is drawn in HTML, not a screenshot, and every figure on it is invented. |
| `styles.css` | All of the styling, including the drawing of the home screen. |
| `script.js` | Reveals blocks as they scroll into view. The page works without it. |
| `assets/` | The icon in the sizes the page and phones ask for. |
| `og.png` | The 1200x630 preview card for links shared on social and chat apps. |
| `.nojekyll` | Stops GitHub Pages from running the files through Jekyll. |

## Publishing a new version

The download buttons point at `releases/latest/download/<name>.apk`, which
always follows to the newest release. Keep the three names exactly as they
are or every link on the page breaks:

```
poysha-arm64.apk     arm64-v8a      most phones
poysha-arm32.apk     armeabi-v7a    older phones
poysha-x86_64.apk    x86_64         emulators
```

So, for each release:

1. Build the split APKs in the app repository.
2. Rename them to the three names above and write a `SHA256SUMS.txt`.
3. `gh release create vX.Y.Z -R Mikdad00000/poysha-app <files>`
4. Edit `index.html`: the version in the eyebrow and the footer, the file
   sizes, and the short checksums in the downloads list.

Pages redeploys on its own when `main` changes.
