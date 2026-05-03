const { app, BrowserWindow, clipboard, ipcMain, shell } = require("electron");
const path = require("path");
const { pathToFileURL } = require("url");
const { execFile } = require("child_process");
const fs = require("fs");
const os = require("os");

const rawTempFiles = new Set();

ipcMain.handle("darkroom-convert-raw", async (_event, filePath) => {
  // Full resolution JPEG — no size cap, preserves original quality for editing and export.
  // JPEG format keeps file ~10x smaller than PNG so the browser loads it much faster.
  const tmpOut = path.join(os.tmpdir(), `darkroom-raw-${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`);
  await new Promise((resolve, reject) => {
    let done = false;
    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      try { child.kill(); } catch (_) {}
      reject(new Error("sips timeout"));
    }, 120000);
    const child = execFile("sips", [
      "-s", "format", "jpeg",
      filePath, "--out", tmpOut,
    ], (err) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (err) reject(new Error(`sips failed: ${err.message}`));
      else resolve();
    });
  });
  rawTempFiles.add(tmpOut);
  return pathToFileURL(tmpOut).href;
});

ipcMain.handle("darkroom-convert-raw-thumb", async (_event, filePath) => {
  // qlmanage uses the embedded JPEG preview in RAW files — 25x faster than sips full decode.
  // Measured: qlmanage = 0.37s vs sips = 8-20s for Canon CR3 files.
  const tmpDir = path.join(os.tmpdir(), `darkroom-ql-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  fs.mkdirSync(tmpDir);

  let thumbPath = null;
  let done = false;

  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        try { child.kill(); } catch (_) {}
        reject(new Error("qlmanage timeout"));
      }, 10000);
      const child = execFile("qlmanage", ["-t", "-s", "400", "-o", tmpDir, filePath], (err) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (err) reject(err);
        else resolve();
      });
    });

    // qlmanage writes "filename.ext.png" into the output directory
    const entries = fs.readdirSync(tmpDir);
    const found = entries.find((f) => /\.(png|jpg|jpeg)$/i.test(f));
    if (!found) throw new Error("qlmanage produced no output");
    thumbPath = path.join(tmpDir, found);

  } catch (_qlErr) {
    // Fallback: sips without formatOptions (avoids the 2x slowdown from formatOptions 72)
    thumbPath = path.join(os.tmpdir(), `darkroom-thumb-${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`);
    let done2 = false;
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (done2) return;
        done2 = true;
        try { child2.kill(); } catch (_) {}
        reject(new Error("sips timeout"));
      }, 30000);
      const child2 = execFile("sips", ["-Z", "400", "-s", "format", "jpeg", filePath, "--out", thumbPath], (err) => {
        if (done2) return;
        done2 = true;
        clearTimeout(timer);
        if (err) reject(new Error(`sips failed: ${err.message}`));
        else resolve();
      });
    });
  }

  rawTempFiles.add(thumbPath);
  return pathToFileURL(thumbPath).href;
});

app.on("before-quit", () => {
  for (const f of rawTempFiles) {
    try { fs.unlinkSync(f); } catch (_) {}
  }
});

ipcMain.handle("darkroom-clipboard-read", () => clipboard.readText());
ipcMain.handle("darkroom-clipboard-write", (_event, text) => clipboard.writeText(String(text || "")));

function dataUrlToBlob(dataUrl) {
  const match = String(dataUrl || "").match(/^data:(.+);base64,(.+)$/);
  if (!match) throw new Error("Invalid image data");
  const bytes = Buffer.from(match[2], "base64");
  return new Blob([bytes], { type: match[1] });
}

function buildConservativeEditPrompt(userPrompt) {
  return [
    "You are editing the provided input photo, not creating a new scene.",
    "Keep the same subject, face, identity, pose, clothing, camera angle, crop, and background.",
    "Do not replace the person. Do not invent a different location. Do not turn the image into a forest, landscape, painting, or unrelated generated image.",
    "Make only realistic photo-editing changes such as exposure, color, contrast, skin retouching, highlight recovery, eye clarity, and background softness.",
    "If there is text or a watermark in the photo, keep it unchanged unless the user explicitly asks to remove it.",
    "The result must still look like the same photograph after professional editing.",
    "",
    "User edit request:",
    userPrompt,
  ].join("\n");
}

ipcMain.handle("darkroom-ai-edit", async (_event, body) => {
  const apiKey = (body?.apiKey || process.env.OPENAI_API_KEY || "").replace(/\s+/g, "");
  if (!apiKey) throw new Error("OpenAI API key is missing.");
  if (!body?.image || !body?.prompt) throw new Error("Image and prompt are required.");

  const form = new FormData();
  form.append("model", process.env.OPENAI_IMAGE_MODEL || "gpt-image-1.5");
  form.append("prompt", buildConservativeEditPrompt(body.prompt));
  form.append("image", dataUrlToBlob(body.image), "photo.png");
  form.append("output_format", "jpeg");
  form.append("quality", "medium");

  const response = await fetch("https://api.openai.com/v1/images/edits", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body: form,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error?.message || "OpenAI image edit failed.");

  const image = result.data?.[0]?.b64_json;
  if (!image) throw new Error("OpenAI response did not include an image.");
  return { image: `data:image/jpeg;base64,${image}` };
});

ipcMain.handle("darkroom-ai-test", async (_event, body) => {
  const apiKey = (body?.apiKey || process.env.OPENAI_API_KEY || "").replace(/\s+/g, "");
  if (!apiKey) throw new Error("OpenAI API key is missing.");

  const response = await fetch("https://api.openai.com/v1/models", {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error?.message || "OpenAI key test failed.");
  return { ok: true, models: result.data?.length || 0 };
});

async function createWindow() {
  const win = new BrowserWindow({
    width: 1500,
    height: 980,
    minWidth: 1180,
    minHeight: 760,
    title: "Darkroom Studio",
    backgroundColor: "#101114",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  await win.loadFile(path.join(__dirname, "index.html"));

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
}

app.whenReady().then(async () => {
  await createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
