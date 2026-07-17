# Verification

- `npm install`: completed with no reported vulnerabilities.
- `npm run build`: completed successfully (TypeScript and Vite production build).
- Development server: verified HTTP 200 at `http://127.0.0.1:5175/`.

## Performance changes

- The video uses `preload="auto"` so buffering begins promptly.
- The hero content renders immediately; staged page-load animation was removed.
- Google Fonts use `display=swap`, allowing text to render before the display face has arrived.
- The video is contained to the opening viewport; the rest of the landing page is static, lightweight markup and CSS.
