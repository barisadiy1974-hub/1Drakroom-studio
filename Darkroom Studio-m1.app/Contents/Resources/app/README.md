# Darkroom Studio

Lightroom-style photo editor prototype packaged as a local desktop app.

## Open

Open the desktop app bundle.

## Current features

- Lightroom-style dark interface
- Multi-photo import and filmstrip
- Exposure, contrast, highlights, shadows, whites, blacks
- Temperature, tint, saturation, vibrance
- Clarity, sharpen, grain, vignette
- Built-in preset engine
- Save/import/export custom presets
- Basic Lightroom `.xmp` preset import
- Before and split compare
- Undo/redo, reset, history snapshots, copy/paste edits
- Rotate, straighten, crop ratios, and center crop
- Local histogram
- HSL color mixer, color grading, detail, noise reduction
- Local auto enhance, preset suggestion, auto crop, background blur, retouch, export upscale preparation
- Real prompt-based AI image edit through OpenAI Images API from the desktop app
- Simple sky/subject/background mask modes
- Text and logo signature/watermark
- Rating, pick/reject, metadata, batch preset, batch export
- Camera folder import for SD cards, USB-mounted cameras, or Canon EOS Utility download folders
- Export edited JPG with quality and resize controls

## Notes

The app processes standard photo edits locally with Canvas. AI edits send the selected image to the OpenAI Images API.
Real AI masks, generative remove, RAW engine, direct PTP/tether camera control, account sync, and desktop packaging can be added as later phases.
