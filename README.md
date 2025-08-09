## AI Image Generator

Beautiful, no-key, client‑side AI image generator. Works out of the box using a free image endpoint. Type a prompt, pick a model, choose aspect ratio and count, then Generate.

### Preview

| Desktop (Light)                                                                                       | Desktop (Dark)                                                                                     |
| ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| <img alt="Desktop preview light" src="./assets/AI Image Generator - White Desktop.png" width="800" /> | <img alt="Desktop preview dark" src="./assets/AI Image Generator- Dark Desktop.png" width="800" /> |

| Mobile (Light)                                                                                      | Mobile (Dark)                                                                                     |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| <img alt="Mobile preview light" src="./assets/AI Image Generator - White Mobile.png" width="280" /> | <img alt="Mobile preview dark" src="./assets/AI Image Generator - Dark Mobile.png" width="280" /> |

### Features

- **No API key required**: Uses a free, keyless image endpoint under the hood
- **Multiple models**: Stable Diffusion, Openjourney, FLUX (as hints)
- **Aspect ratios**: Square, landscape, portrait (sizes snapped to multiples of 16)
- **Batch generation**: 1–4 images at once with per-card loading and error states
- **Downloads**: Hover any image to download
- **Dark/Light theme**: Toggle persists in localStorage
- **Responsive**: Optimized for desktop and mobile

### How it works (short)

- 100% client-side. When you click Generate, the app builds image URLs from your prompt/options and sets them on `<img>` tags. As images load, spinners disappear and cards become interactive.

### Getting started

1. Open `index.html` in your browser (double-click or use a static server)
2. Enter a prompt, choose model, count, and aspect ratio
3. Click Generate

Optional: Use a simple static server for better caching

```bash
npx serve .
# or
python -m http.server 5173
```

### Folder structure

```
AI Image Generator/
  index.html
  style.css
  script.js
  assets/
    AI Image Generator - White Desktop.png
    AI Image Generator- Dark Desktop.png
    AI Image Generator - White Mobile.png
    AI Image Generator - Dark Mobile.png
```

### Tech stack

- Vanilla HTML/CSS/JS
- Font Awesome for icons

### Notes and tips

- Some models can queue; images load progressively, and failed loads show an error on that card only.
- The Generate button shows a spinner while requests are in flight.

### License

MIT
