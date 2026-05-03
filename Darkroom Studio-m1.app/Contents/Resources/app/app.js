const $ = (id) => document.getElementById(id);

const defaultAdjustments = {
  exposure: 0,
  contrast: 0,
  highlights: 0,
  shadows: 0,
  whites: 0,
  blacks: 0,
  texture: 0,
  clarity: 0,
  dehaze: 0,
  saturation: 0,
  vibrance: 0,
  temperature: 0,
  tint: 0,
  sharpen: 0,
  grain: 0,
  vignette: 0,
  straighten: 0,
  redHue: 0,     redSat: 0,     redLum: 0,
  orangeHue: 0,  orangeSat: 0,  orangeLum: 0,
  yellowHue: 0,  yellowSat: 0,  yellowLum: 0,
  greenHue: 0,   greenSat: 0,   greenLum: 0,
  aquaHue: 0,    aquaSat: 0,    aquaLum: 0,
  blueHue: 0,    blueSat: 0,    blueLum: 0,
  purpleHue: 0,  purpleSat: 0,  purpleLum: 0,
  magentaHue: 0, magentaSat: 0, magentaLum: 0,
  shadowTone: 0,
  midTone: 0,
  highlightTone: 0,
  noiseReduction: 0,
  bgBlur: 0,
  faceRetouch: 0,
  presetAmount: 100,
  watermarkSize: 4,
  watermarkOpacity: 70,
  watermarkMargin: 4,
  logoSize: 6,
  logoOpacity: 80,
};

const controlGroups = {
  lightControls: [
    ["exposure", "Exposure", -2, 2, 0.01],
    ["contrast", "Contrast", -100, 100, 1],
    ["highlights", "Highlights", -100, 100, 1],
    ["shadows", "Shadows", -100, 100, 1],
    ["whites", "Whites", -100, 100, 1],
    ["blacks", "Blacks", -100, 100, 1],
  ],
  colorControls: [
    ["temperature", "Temp", -100, 100, 1],
    ["tint", "Tint", -100, 100, 1],
    ["saturation", "Saturation", -100, 100, 1],
    ["vibrance", "Vibrance", -100, 100, 1],
    ["presetAmount", "Preset Amt", 0, 100, 1],
  ],
  effectControls: [
    ["texture", "Texture", -100, 100, 1],
    ["clarity", "Clarity", -100, 100, 1],
    ["dehaze", "Dehaze", -100, 100, 1],
    ["grain", "Grain", 0, 100, 1],
    ["vignette", "Vignette", -100, 100, 1],
  ],
  transformControls: [
    ["straighten", "Straighten", -12, 12, 0.1],
  ],
  hslControls: [
    ["redHue",     "Red Hue",     -60, 60, 1], ["redSat",     "Red Sat",     -100, 100, 1], ["redLum",     "Red Lum",     -100, 100, 1],
    ["orangeHue",  "Orange Hue",  -60, 60, 1], ["orangeSat",  "Orange Sat",  -100, 100, 1], ["orangeLum",  "Orange Lum",  -100, 100, 1],
    ["yellowHue",  "Yellow Hue",  -60, 60, 1], ["yellowSat",  "Yellow Sat",  -100, 100, 1], ["yellowLum",  "Yellow Lum",  -100, 100, 1],
    ["greenHue",   "Green Hue",   -60, 60, 1], ["greenSat",   "Green Sat",   -100, 100, 1], ["greenLum",   "Green Lum",   -100, 100, 1],
    ["aquaHue",    "Aqua Hue",    -60, 60, 1], ["aquaSat",    "Aqua Sat",    -100, 100, 1], ["aquaLum",    "Aqua Lum",    -100, 100, 1],
    ["blueHue",    "Blue Hue",    -60, 60, 1], ["blueSat",    "Blue Sat",    -100, 100, 1], ["blueLum",    "Blue Lum",    -100, 100, 1],
    ["purpleHue",  "Purple Hue",  -60, 60, 1], ["purpleSat",  "Purple Sat",  -100, 100, 1], ["purpleLum",  "Purple Lum",  -100, 100, 1],
    ["magentaHue", "Magenta Hue", -60, 60, 1], ["magentaSat", "Magenta Sat", -100, 100, 1], ["magentaLum", "Magenta Lum", -100, 100, 1],
  ],
  gradingControls: [
    ["shadowTone", "Shadows", -100, 100, 1],
    ["midTone", "Midtones", -100, 100, 1],
    ["highlightTone", "Highlights", -100, 100, 1],
  ],
  detailControls: [
    ["sharpen", "Sharpen", 0, 100, 1],
    ["noiseReduction", "Noise Reduction", 0, 100, 1],
    ["bgBlur", "Background Blur", 0, 100, 1],
    ["faceRetouch", "Face Retouch", 0, 100, 1],
  ],
  watermarkControls: [
    ["watermarkSize", "Size", 1, 12, 0.1],
    ["watermarkOpacity", "Opacity", 0, 100, 1],
    ["watermarkMargin", "Margin", 1, 12, 0.1],
    ["logoSize", "Logo Size", 1, 18, 0.1],
    ["logoOpacity", "Logo Opacity", 0, 100, 1],
  ],
};

const starterPresets = [
  // PORTRAIT
  ["Clean Portrait", "portrait", "Natural skin, open shadows",
    { exposure: 0.10, contrast: 5, highlights: -20, shadows: 18, whites: 8, blacks: -8,
      saturation: 2, vibrance: 16, temperature: 6, tint: 2, clarity: -6, sharpen: 16,
      faceRetouch: 14, noiseReduction: 8, orangeSat: 8, orangeHue: -3, redSat: -8, highlightTone: 4 }],
  ["Wedding Soft", "portrait", "Ethereal bright whites, soft skin",
    { exposure: 0.26, contrast: -10, highlights: -38, shadows: 30, whites: 22, blacks: -22,
      saturation: -6, vibrance: 18, temperature: 8, tint: 5, clarity: -16, sharpen: 10,
      faceRetouch: 20, grain: 4, highlightTone: 6, shadowTone: -6 }],
  ["Wedding Collection", "portrait", "Bright elegant romantic tones",
    { exposure: 0.28, contrast: -6, highlights: -40, shadows: 30, whites: 22, blacks: -22,
      saturation: -10, vibrance: 20, temperature: 10, tint: 5, clarity: -14,
      faceRetouch: 20, highlightTone: 8, shadowTone: -8 }],
  ["Light Airy", "light", "Blown-bright airy look",
    { exposure: 0.34, contrast: -12, highlights: -44, shadows: 34, whites: 26, blacks: -20,
      saturation: -12, vibrance: 12, temperature: 6, tint: 4, clarity: -16,
      faceRetouch: 16, highlightTone: 4 }],
  ["Light White", "light", "Clean white minimal",
    { exposure: 0.28, contrast: 0, highlights: -34, shadows: 26, whites: 34, blacks: -14,
      saturation: -24, vibrance: 2, temperature: -2, tint: 0, clarity: -8, sharpen: 10 }],
  ["Creamy Beige", "creamy", "Warm elegant creamy finish",
    { exposure: 0.16, contrast: -6, highlights: -30, shadows: 28, whites: 14, blacks: -14,
      saturation: -12, vibrance: 16, temperature: 18, tint: 6, clarity: -18,
      faceRetouch: 20, orangeSat: 8, yellowSat: -8, highlightTone: 8 }],
  ["Creamy Rose", "creamy", "Soft feminine rose and skin",
    { exposure: 0.20, contrast: -10, highlights: -34, shadows: 30, whites: 18, blacks: -16,
      saturation: -14, vibrance: 20, temperature: 14, tint: 18, clarity: -20,
      faceRetouch: 24, redSat: 6, orangeSat: 8, highlightTone: 10, shadowTone: -4 }],
  ["Blogger Clean", "bloggers", "Bright influencer clean color",
    { exposure: 0.24, contrast: 8, highlights: -24, shadows: 26, whites: 18, blacks: -14,
      saturation: -2, vibrance: 22, temperature: 6, tint: 3, clarity: -4, sharpen: 14,
      faceRetouch: 16, highlightTone: 5 }],
  ["Blogger Glow", "bloggers", "Warm soft social glow",
    { exposure: 0.30, contrast: -6, highlights: -32, shadows: 32, whites: 22, blacks: -20,
      saturation: -4, vibrance: 26, temperature: 16, tint: 8, clarity: -16,
      faceRetouch: 24, grain: 3, highlightTone: 8, shadowTone: -4 }],
  ["Male Grit", "male", "Masculine deep contrast",
    { exposure: -0.08, contrast: 40, highlights: 14, shadows: 6, whites: 6, blacks: 24,
      saturation: -18, vibrance: 4, temperature: -8, tint: 2, clarity: 40, sharpen: 32,
      orangeSat: -12, shadowTone: -16, vignette: -14 }],
  ["Male Classic", "male", "Clean sharp portrait for men",
    { exposure: 0.04, contrast: 22, highlights: -16, shadows: 18, whites: 8, blacks: -10,
      saturation: -10, vibrance: 10, temperature: 4, tint: 2, clarity: 22, sharpen: 26,
      faceRetouch: 6, noiseReduction: 8 }],
  ["Silver Portrait", "metallic", "Cool editorial fashion skin",
    { exposure: 0.08, contrast: 22, highlights: -22, shadows: 20, whites: 10, blacks: -12,
      saturation: -30, vibrance: 8, temperature: -22, tint: 4, clarity: 14, sharpen: 22,
      faceRetouch: 20, orangeSat: -20, redSat: -12, blueSat: 22 }],

  // CINEMATIC / FILM
  ["Cinematic", "cinematic", "Warm orange + teal split grade",
    { exposure: -0.08, contrast: 28, highlights: 20, shadows: -6, whites: 8, blacks: 20,
      saturation: -10, vibrance: 10, temperature: 6, tint: 3, clarity: 16, sharpen: 20,
      vignette: -22, shadowTone: -22, highlightTone: 18, orangeSat: 10, aquaSat: 14 }],
  ["Movie Collection", "cinematic", "Pulled-down cinematic color",
    { exposure: -0.08, contrast: 44, highlights: 26, shadows: 16, whites: 12, blacks: 24,
      saturation: -12, vibrance: 12, temperature: -6, tint: 5, clarity: 28, sharpen: 26,
      vignette: -30, shadowTone: -22, highlightTone: 14, orangeSat: 14, aquaSat: 14 }],
  ["Cinematic Light Collection", "cinematic", "Airy cinematic glow",
    { exposure: 0.24, contrast: 12, highlights: -38, shadows: 26, whites: 20, blacks: -16,
      saturation: -6, vibrance: 16, temperature: 5, tint: 3, clarity: -8, sharpen: 12,
      highlightTone: 10, shadowTone: -10 }],
  ["Cold Urban", "cinematic", "Cool blue city drama",
    { exposure: -0.10, contrast: 32, highlights: 14, shadows: -12, whites: 8, blacks: 22,
      saturation: -16, vibrance: 4, temperature: -38, tint: 8, clarity: 22, sharpen: 28,
      vignette: -20, shadowTone: -28, blueHue: -8, blueSat: 20, aquaSat: 12 }],
  ["Neon Light Collection", "cinematic", "Night neon cyberpunk",
    { exposure: 0.06, contrast: 38, highlights: 18, shadows: 26, whites: 8, blacks: 24,
      saturation: 6, vibrance: 34, temperature: -26, tint: 38, clarity: 26, sharpen: 20,
      vignette: -34, blueSat: 34, purpleSat: 30, aquaSat: 26, shadowTone: -30, midTone: 12 }],
  ["Night Street", "cinematic", "Neon-lit street atmosphere",
    { exposure: 0.16, contrast: 26, highlights: -36, shadows: 30, blacks: -14,
      saturation: 8, vibrance: 26, temperature: -14, tint: 22, clarity: 22, sharpen: 18,
      blueSat: 16, purpleSat: 14, shadowTone: -20, midTone: 10 }],
  ["Moody Film", "cinematic", "Dark lifted-black matte film",
    { exposure: -0.24, contrast: 16, highlights: 18, shadows: 22, whites: -16, blacks: -22,
      saturation: -16, vibrance: 6, temperature: 5, tint: 4, clarity: 10, sharpen: 12,
      grain: 22, vignette: -28, shadowTone: -16, midTone: -4 }],
  ["Warm Film", "cinematic", "Golden nostalgic tones",
    { exposure: 0.06, contrast: 8, highlights: -22, shadows: 18, whites: -6, blacks: -14,
      saturation: -6, vibrance: 12, temperature: 26, tint: 8, clarity: -4, sharpen: 10,
      grain: 14, vignette: -10, shadowTone: 8, highlightTone: 14, orangeSat: 12, yellowSat: 8 }],

  // FILM EMULATION
  ["Retro Film Collection", "film", "Warm analog print with grain",
    { exposure: 0.06, contrast: -10, highlights: -20, shadows: 28, whites: -10, blacks: -22,
      saturation: -20, vibrance: 10, temperature: 22, tint: 12, clarity: -6,
      grain: 30, vignette: -14, shadowTone: 6, highlightTone: 12,
      orangeSat: 14, greenSat: -20, redHue: 4 }],
  ["Fuji Film Collection", "film", "Fuji tones, green shift, fine grain",
    { exposure: 0.04, contrast: 8, highlights: -18, shadows: 16, whites: 2, blacks: -8,
      saturation: -4, vibrance: 16, temperature: 10, tint: 6, clarity: 2, sharpen: 18,
      grain: 16, greenHue: -10, greenSat: -10, orangeSat: 10, yellowSat: 6,
      shadowTone: 4, highlightTone: 8 }],
  ["Analog Collection", "film", "Warm analog texture and shift",
    { exposure: 0.00, contrast: 6, highlights: -24, shadows: 24, whites: -8, blacks: -16,
      saturation: -14, vibrance: 8, temperature: 16, tint: 16, clarity: -2,
      grain: 36, redHue: 8, blueHue: -10, orangeSat: 10, vignette: -20,
      shadowTone: 6, highlightTone: 10 }],
  ["Vintage Matte", "film", "Faded lifted-black print",
    { exposure: 0.00, contrast: -16, highlights: -16, shadows: 32, whites: -14, blacks: -26,
      saturation: -24, vibrance: 6, temperature: 14, tint: 8, clarity: -6,
      grain: 26, vignette: -16, shadowTone: 6, midTone: 4 }],

  // METALLIC
  ["Metal Chrome", "metallic", "Cold bright specular chrome",
    { exposure: -0.06, contrast: 42, highlights: -30, shadows: 14, whites: 22, blacks: 22,
      saturation: -44, vibrance: -18, temperature: -44, tint: 6, clarity: 40, sharpen: 38,
      noiseReduction: 8, vignette: -14, shadowTone: -24, highlightTone: -16,
      blueSat: 18, aquaSat: 12 }],
  ["Brushed Steel", "metallic", "Matte industrial texture silver",
    { exposure: 0.02, contrast: 28, highlights: 22, shadows: 26, whites: 4, blacks: -12,
      saturation: -58, vibrance: -22, temperature: -26, tint: -5, clarity: 48, sharpen: 30,
      grain: 10, shadowTone: -14, blueHue: -10, blueSat: 10 }],
  ["Liquid Silver", "metallic", "Glossy bright metallic",
    { exposure: 0.18, contrast: 50, highlights: -36, shadows: 6, whites: 30, blacks: 28,
      saturation: -50, vibrance: 0, temperature: -36, tint: 8, clarity: 36, sharpen: 42,
      shadowTone: -20, highlightTone: -14 }],
  ["Dark Titanium", "metallic", "Deep matte black titanium",
    { exposure: -0.32, contrast: 54, highlights: -16, shadows: -12, whites: 12, blacks: 36,
      saturation: -36, vibrance: -16, temperature: -30, tint: 10, clarity: 52, sharpen: 38,
      grain: 12, vignette: -36, shadowTone: -32 }],

  // MOODY / DARK
  ["Moody Blue Collection", "moody", "Teal shadows, deep contrast",
    { exposure: -0.14, contrast: 34, highlights: 18, shadows: 8, whites: 4, blacks: 24,
      saturation: -20, vibrance: 8, temperature: -36, tint: 8, clarity: 26, sharpen: 24,
      blueSat: 26, aquaSat: 16, shadowTone: -36, vignette: -28 }],
  ["Moody Tropical Collection", "moody", "Muted tropics, warm skin",
    { exposure: -0.06, contrast: 22, highlights: 14, shadows: 20, whites: 2, blacks: 12,
      saturation: -8, vibrance: 16, temperature: 8, tint: -4, clarity: 18, sharpen: 18,
      greenHue: -18, greenSat: -24, aquaSat: 14, orangeSat: 12, vignette: -18,
      shadowTone: -14, highlightTone: 8 }],
  ["Dark Rich", "dark", "Luxury deep contrast",
    { exposure: -0.36, contrast: 52, highlights: 28, shadows: -10, whites: 6, blacks: 42,
      saturation: -18, vibrance: 2, temperature: -4, tint: 10, clarity: 36, sharpen: 26,
      vignette: -42, shadowTone: -20 }],
  ["Dark Editorial", "dark", "High-fashion darkness",
    { exposure: -0.24, contrast: 42, highlights: 22, shadows: 2, whites: 8, blacks: 30,
      saturation: -30, vibrance: 6, temperature: -20, tint: 12, clarity: 30, sharpen: 20,
      faceRetouch: 8, vignette: -32, shadowTone: -18 }],
  ["Blue Moody", "blue", "Emotional deep blue shadows",
    { exposure: -0.18, contrast: 38, highlights: 20, shadows: 12, whites: 4, blacks: 28,
      saturation: -24, vibrance: 10, temperature: -38, tint: 10, clarity: 30, sharpen: 22,
      blueSat: 36, aquaSat: 12, shadowTone: -36, vignette: -34 }],
  ["Urban Steel", "urban", "City steel high contrast",
    { exposure: -0.10, contrast: 38, highlights: 16, shadows: 4, whites: 10, blacks: 28,
      saturation: -30, vibrance: 2, temperature: -32, tint: 8, clarity: 38, sharpen: 30,
      blueSat: 20, aquaSat: 8, vignette: -26, shadowTone: -26 }],
  ["Urban Night", "urban", "Dark neon city nightlife",
    { exposure: -0.18, contrast: 46, highlights: 24, shadows: 18, whites: 6, blacks: 34,
      saturation: 0, vibrance: 28, temperature: -24, tint: 30, clarity: 32, sharpen: 22,
      purpleSat: 34, blueSat: 30, aquaSat: 18, vignette: -38, shadowTone: -28, midTone: 12 }],

  // ORANGE & TEAL
  ["Orange & Teal Classic", "orangeTeal", "Classic Hollywood orange-teal grade",
    { exposure: 0.00, contrast: 28, highlights: 14, shadows: 16, whites: 8, blacks: 16,
      saturation: -6, vibrance: 22, temperature: -4, tint: 2, clarity: 22, sharpen: 22,
      orangeHue: -8, orangeSat: 26, aquaHue: -16, aquaSat: 38, blueSat: 22, greenSat: -18,
      shadowTone: -30, highlightTone: 18 }],
  ["Orange & Teal Soft", "orangeTeal", "Soft balanced teal-orange",
    { exposure: 0.08, contrast: 16, highlights: -22, shadows: 22, whites: 10, blacks: -6,
      saturation: -8, vibrance: 18, temperature: 2, tint: 2, clarity: 8,
      orangeHue: -4, orangeSat: 18, aquaHue: -10, aquaSat: 26,
      shadowTone: -18, highlightTone: 10 }],

  // NATURE / LANDSCAPE
  ["Nature Emerald", "nature", "Rich saturated greens",
    { exposure: 0.06, contrast: 20, highlights: -24, shadows: 22, whites: 10, blacks: -6,
      saturation: 2, vibrance: 30, temperature: 4, tint: -8, clarity: 24, sharpen: 24,
      greenSat: 28, greenHue: -8, aquaSat: 14, yellowSat: 8 }],
  ["Nature Golden", "nature", "Golden hour warmth",
    { exposure: 0.10, contrast: 14, highlights: -28, shadows: 24, whites: 8, blacks: -4,
      saturation: 4, vibrance: 26, temperature: 26, tint: 4, clarity: 18, sharpen: 20,
      yellowSat: 20, greenHue: -10, greenSat: 12, orangeSat: 16,
      highlightTone: 12, shadowTone: 6 }],
  ["Travel Pop", "travel", "Punchy vivid travel color",
    { exposure: 0.08, contrast: 22, highlights: -16, shadows: 20, whites: 14, blacks: 6,
      saturation: 12, vibrance: 30, temperature: 6, tint: 0, clarity: 18, sharpen: 24,
      highlightTone: 4 }],

  // AESTHETIC / MINIMAL
  ["No Filter Collection", "featured", "Honest clean correction",
    { exposure: 0.06, contrast: 8, highlights: -14, shadows: 14, whites: 6, blacks: -3,
      saturation: 0, vibrance: 8, temperature: 0, tint: 0, clarity: 6, sharpen: 14 }],
  ["Minimalist Collection", "aesthetic", "Airy whites, low saturation",
    { exposure: 0.22, contrast: 6, highlights: -28, shadows: 24, whites: 20, blacks: -10,
      saturation: -28, vibrance: -6, temperature: 2, tint: 0, clarity: -8, sharpen: 12 }],
  ["Matte Dream Collection", "aesthetic", "True lifted-black matte pastel",
    { exposure: 0.10, contrast: -20, highlights: 12, shadows: 38, whites: -12, blacks: -28,
      saturation: -16, vibrance: 14, temperature: 6, tint: 6, clarity: -14, vignette: -8, grain: 8,
      shadowTone: -8, highlightTone: 6 }],
  ["Muted Modern", "muted", "Desaturated modern matte",
    { exposure: 0.04, contrast: 2, highlights: -16, shadows: 26, whites: 2, blacks: -14,
      saturation: -46, vibrance: -10, temperature: 4, tint: 2, clarity: -2, grain: 10 }],
  ["Muted Olive", "muted", "Muted olive greens warm skin",
    { exposure: 0.00, contrast: 12, highlights: -20, shadows: 24, whites: 2, blacks: -8,
      saturation: -32, vibrance: 4, temperature: 8, tint: -8, clarity: 8,
      greenHue: -22, greenSat: -32, orangeSat: 10, shadowTone: 4 }],

  // BLUE
  ["Blue Ice", "blue", "Crisp cold blue shade",
    { exposure: 0.10, contrast: 20, highlights: -22, shadows: 18, whites: 20, blacks: -12,
      saturation: -20, vibrance: 8, temperature: -46, tint: 4, clarity: 26, sharpen: 24,
      blueSat: 30, aquaSat: 18, shadowTone: -24, highlightTone: -8 }],

  // RETRO
  ["Retro Summer", "retro", "Faded warm summer print",
    { exposure: 0.12, contrast: -8, highlights: -20, shadows: 30, whites: -2, blacks: -20,
      saturation: -10, vibrance: 14, temperature: 26, tint: 10, clarity: -6,
      grain: 24, orangeSat: 18, yellowSat: 8, greenSat: -18, vignette: -8,
      shadowTone: 6, highlightTone: 12 }],
  ["Retro 90s", "retro", "90s flash faded color",
    { exposure: 0.22, contrast: 8, highlights: -14, shadows: 24, whites: 18, blacks: -16,
      saturation: -18, vibrance: 8, temperature: 10, tint: 16, clarity: 2, grain: 32,
      redHue: 6, blueHue: -8, orangeSat: 12, vignette: -10, shadowTone: 8, highlightTone: 6 }],

  // FOOD
  ["Food Bright", "food", "Fresh vivid food color",
    { exposure: 0.20, contrast: 16, highlights: -20, shadows: 22, whites: 20, blacks: -8,
      saturation: 10, vibrance: 30, temperature: 10, tint: 0, clarity: 20, sharpen: 22,
      orangeSat: 20, yellowSat: 16, redSat: 10, highlightTone: 6 }],
  ["Food Dark Table", "food", "Moody restaurant dark table",
    { exposure: -0.14, contrast: 36, highlights: 20, shadows: 10, whites: 4, blacks: 28,
      saturation: 0, vibrance: 16, temperature: 16, tint: 4, clarity: 30, sharpen: 26,
      vignette: -30, shadowTone: 6, highlightTone: 14 }],

  // HOLIDAY
  ["Pumpkin Spice Collection", "holiday", "Warm autumn orange",
    { exposure: 0.04, contrast: 16, highlights: -18, shadows: 20, whites: 4, blacks: 4,
      saturation: 2, vibrance: 18, temperature: 32, tint: 8, clarity: 10,
      orangeSat: 26, yellowSat: 12, greenSat: -28, redSat: 8,
      shadowTone: 14, highlightTone: 12 }],
  ["Holiday Bundle", "holiday", "Warm festive indoor light",
    { exposure: 0.14, contrast: 10, highlights: -26, shadows: 24, whites: 14, blacks: -2,
      saturation: 4, vibrance: 22, temperature: 22, tint: 8, clarity: -4,
      orangeSat: 20, redSat: 16, vignette: -12, shadowTone: 10, highlightTone: 14 }],
  ["Winter Sparkle", "holiday", "Cool crisp winter whites",
    { exposure: 0.20, contrast: 18, highlights: -28, shadows: 16, whites: 28, blacks: -8,
      saturation: -12, vibrance: 8, temperature: -24, tint: 4, clarity: 20, sharpen: 26,
      blueSat: 16, shadowTone: -16, highlightTone: -4 }],

  // PRODUCT / SOCIAL
  ["Product Clean", "travel", "Neutral sharp product",
    { exposure: 0.12, contrast: 10, highlights: -14, shadows: 16, whites: 6, blacks: -4,
      saturation: -4, clarity: 10, sharpen: 28, noiseReduction: 8 }],
  ["Instagram Look", "travel", "Bright vivid social media",
    { exposure: 0.20, contrast: 14, highlights: -14, shadows: 22, saturation: 10,
      vibrance: 24, temperature: 8, clarity: 8, sharpen: 16, highlightTone: 6 }],

  // BLACK & WHITE
  ["Black & White", "blackwhite", "High-detail monochrome",
    { exposure: 0.04, contrast: 36, highlights: 12, shadows: 14, whites: 8, blacks: -8,
      saturation: -100, clarity: 26, sharpen: 20, vignette: -18, noiseReduction: 6 }],

  // ============ SUMMER 2025 (yaz) ============
  ["Summer Glow", "summer", "Warm golden-hour skin glow",
    { exposure: 0.18, contrast: 6, highlights: -28, shadows: 26, whites: 14, blacks: -16,
      saturation: -4, vibrance: 22, temperature: 16, tint: 5, clarity: -8, sharpen: 14,
      orangeSat: 10, orangeHue: -4, yellowSat: 8, redSat: -6,
      highlightTone: 8, shadowTone: -4, faceRetouch: 14, grain: 4 }],
  ["Beach Day", "summer", "Bright airy with vivid teal water",
    { exposure: 0.28, contrast: 10, highlights: -20, shadows: 22, whites: 18, blacks: -12,
      saturation: 4, vibrance: 28, temperature: 8, tint: 2, clarity: -6, sharpen: 16,
      blueSat: 20, aquaSat: 22, aquaHue: -8, blueHue: -4, orangeSat: 8,
      highlightTone: 6 }],
  ["Tropical Heat", "summer", "Vivid tropical orange and teal",
    { exposure: 0.10, contrast: 18, highlights: -22, shadows: 18, whites: 8, blacks: -8,
      saturation: 8, vibrance: 32, temperature: 14, tint: 6, clarity: 8, sharpen: 18,
      orangeSat: 22, aquaSat: 26, blueSat: 14, greenSat: 10, yellowSat: 10,
      shadowTone: -8, highlightTone: 12 }],
  ["Sun-Kissed", "summer", "Soft warm portrait glow",
    { exposure: 0.22, contrast: -6, highlights: -32, shadows: 30, whites: 16, blacks: -18,
      saturation: -8, vibrance: 24, temperature: 18, tint: 8, clarity: -14, sharpen: 12,
      orangeSat: 14, orangeHue: -4, redSat: -8, yellowSat: 8, magentaSat: 6,
      highlightTone: 12, shadowTone: -6, faceRetouch: 18, grain: 6 }],
  ["Golden Hour 2025", "summer", "Rich amber sunset light",
    { exposure: 0.10, contrast: 14, highlights: -24, shadows: 20, whites: 6, blacks: -10,
      saturation: -2, vibrance: 18, temperature: 24, tint: 10, clarity: 4, sharpen: 14,
      orangeSat: 18, yellowSat: 12, redSat: 6, orangeHue: -2,
      highlightTone: 14, shadowTone: 4 }],
  ["Pool Bright", "summer", "Crisp pool water cyan punch",
    { exposure: 0.32, contrast: 10, highlights: -16, shadows: 24, whites: 22, blacks: -12,
      saturation: 2, vibrance: 22, temperature: 4, tint: 2, clarity: -4, sharpen: 18,
      blueSat: 16, aquaSat: 24, aquaLum: 8,
      highlightTone: 6, shadowTone: -2 }],
  ["Summer Haze", "summer", "Hazy lifted-shadow film summer",
    { exposure: 0.14, contrast: -10, highlights: -20, shadows: 28, whites: 8, blacks: -22,
      saturation: -10, vibrance: 14, temperature: 12, tint: 6, clarity: -12, sharpen: 8,
      orangeSat: 10, redSat: -4, greenSat: -8,
      grain: 18, vignette: -10, shadowTone: 10, highlightTone: 14 }],
  ["Sunset Drift", "summer", "Magenta-orange dusk grade",
    { exposure: -0.04, contrast: 18, highlights: -16, shadows: 14, whites: 4, blacks: 8,
      saturation: -4, vibrance: 22, temperature: 18, tint: 14, clarity: 6, sharpen: 16,
      orangeSat: 16, redSat: 12, magentaSat: 18, magentaHue: -6,
      purpleSat: 14, blueSat: 8, blueHue: -4,
      shadowTone: -16, highlightTone: 16, vignette: -14 }],

  // ============ SPRING 2025 (bahar) ============
  ["Spring Bloom", "spring", "Soft pink and fresh green florals",
    { exposure: 0.20, contrast: -4, highlights: -28, shadows: 26, whites: 16, blacks: -16,
      saturation: -8, vibrance: 18, temperature: 8, tint: 8, clarity: -10, sharpen: 12,
      greenSat: 10, greenHue: -8, yellowSat: 8, redSat: -4, magentaSat: 12,
      highlightTone: 6, shadowTone: -4, faceRetouch: 12, grain: 4 }],
  ["Fresh Meadow", "spring", "Bright clean spring greens",
    { exposure: 0.22, contrast: 8, highlights: -22, shadows: 20, whites: 14, blacks: -10,
      saturation: -2, vibrance: 20, temperature: 4, tint: 4, clarity: 4, sharpen: 16,
      greenSat: 18, greenHue: -10, yellowSat: 12, aquaSat: 6,
      highlightTone: 4 }],
  ["Cherry Blossom", "spring", "Delicate pink pastel",
    { exposure: 0.30, contrast: -10, highlights: -34, shadows: 32, whites: 20, blacks: -22,
      saturation: -16, vibrance: 16, temperature: 8, tint: 18, clarity: -16, sharpen: 10,
      redSat: 8, magentaSat: 14, redHue: 6, orangeSat: -6,
      highlightTone: 10, shadowTone: -4, grain: 4, faceRetouch: 16 }],
  ["Pastel Soft", "spring", "Low contrast airy pastels",
    { exposure: 0.32, contrast: -14, highlights: -38, shadows: 34, whites: 18, blacks: -22,
      saturation: -22, vibrance: 10, temperature: 6, tint: 8, clarity: -18, sharpen: 8,
      redSat: -6, greenSat: -8, blueSat: -8, magentaSat: -4,
      highlightTone: 8, shadowTone: -2, faceRetouch: 14, grain: 6 }],
  ["Morning Dew", "spring", "Cool clean fresh morning",
    { exposure: 0.18, contrast: 12, highlights: -16, shadows: 20, whites: 12, blacks: -8,
      saturation: -2, vibrance: 18, temperature: -8, tint: 4, clarity: 8, sharpen: 16,
      greenSat: 14, aquaSat: 12, blueSat: 8, blueHue: -4,
      highlightTone: -4, shadowTone: -8 }],
  ["Wildflower", "spring", "Vibrant warm florals",
    { exposure: 0.16, contrast: 12, highlights: -22, shadows: 22, whites: 12, blacks: -10,
      saturation: 4, vibrance: 26, temperature: 10, tint: 10, clarity: 6, sharpen: 16,
      orangeSat: 14, yellowSat: 14, magentaSat: 16, redSat: 8, greenSat: 10,
      highlightTone: 6, shadowTone: -4 }],
  ["Soft Light Portrait", "spring", "Gentle warm portrait spring",
    { exposure: 0.24, contrast: -8, highlights: -30, shadows: 28, whites: 14, blacks: -16,
      saturation: -10, vibrance: 16, temperature: 12, tint: 6, clarity: -12, sharpen: 10,
      orangeSat: 8, redSat: -4, magentaSat: 8,
      highlightTone: 8, shadowTone: -2, faceRetouch: 18, grain: 4 }],
  ["Spring Breeze", "spring", "Light airy whites",
    { exposure: 0.38, contrast: -16, highlights: -42, shadows: 36, whites: 28, blacks: -22,
      saturation: -18, vibrance: 12, temperature: 4, tint: 4, clarity: -16, sharpen: 8,
      highlightTone: 6, shadowTone: -2, faceRetouch: 14 }],

  // ============ FILM 2025 ============
  ["Kodak Portra 400", "film", "Classic Portra portrait film",
    { exposure: 0.06, contrast: -2, highlights: -16, shadows: 18, whites: -4, blacks: -10,
      saturation: -8, vibrance: 12, temperature: 12, tint: 6, clarity: -4, sharpen: 12,
      orangeHue: -4, orangeSat: 10, redSat: -8, yellowSat: 4, greenSat: -10,
      grain: 14, highlightTone: 8, shadowTone: 4 }],
  ["Fuji Pro 400H", "film", "Cool Fuji wedding film",
    { exposure: 0.08, contrast: 0, highlights: -18, shadows: 16, whites: 0, blacks: -8,
      saturation: -10, vibrance: 14, temperature: -2, tint: 6, clarity: -2, sharpen: 12,
      greenHue: -6, greenSat: -8, blueSat: 6, aquaSat: 4, redSat: -4,
      grain: 12, highlightTone: 4, shadowTone: 2 }],
  ["Cinestill 800T", "film", "Tungsten night film with halation",
    { exposure: -0.04, contrast: 8, highlights: -22, shadows: 22, whites: -8, blacks: -16,
      saturation: -6, vibrance: 14, temperature: -22, tint: 8, clarity: 4, sharpen: 14,
      blueSat: 18, aquaSat: 14, redSat: 12, redHue: 4, orangeSat: 16, magentaSat: 10,
      grain: 22, vignette: -16, shadowTone: -10, highlightTone: 18 }],
  ["Cinematic Teal Orange 2025", "cinematic", "Modern cinema split grade",
    { exposure: -0.06, contrast: 24, highlights: -10, shadows: -8, whites: 10, blacks: 18,
      saturation: -8, vibrance: 14, temperature: 4, tint: 4, clarity: 14, sharpen: 22,
      orangeSat: 16, orangeHue: -4, aquaSat: 18, blueSat: 14, blueHue: -6,
      shadowTone: -22, highlightTone: 14, vignette: -20 }],

  // ============ GREY COLLECTION ============
  ["GREY Muted", "muted", "Desaturated cool grey",
    { exposure: 0.06, contrast: 4, highlights: -16, shadows: 18, whites: -4, blacks: -10,
      saturation: -34, vibrance: 8, temperature: -6, tint: 2, clarity: -2, sharpen: 14,
      redSat: -16, orangeSat: -10, yellowSat: -16, greenSat: -18, magentaSat: -10,
      highlightTone: -4, shadowTone: -8, grain: 8 }],
  ["GREY Film", "muted", "Faded vintage grey film",
    { exposure: 0.04, contrast: -10, highlights: -14, shadows: 24, whites: -8, blacks: -22,
      saturation: -38, vibrance: 6, temperature: -4, tint: 4, clarity: -6, sharpen: 8,
      redSat: -20, orangeSat: -14, blueSat: -8, greenSat: -22, magentaSat: -14,
      grain: 18, highlightTone: 4, shadowTone: 4 }],
  ["GREY Editorial", "muted", "High-fashion editorial grey",
    { exposure: -0.02, contrast: 16, highlights: -8, shadows: 14, whites: -2, blacks: -6,
      saturation: -42, vibrance: 4, temperature: -10, tint: 0, clarity: 12, sharpen: 22,
      redSat: -20, orangeSat: -16, blueSat: -10, greenSat: -22, magentaSat: -16,
      shadowTone: -10, highlightTone: -2, vignette: -8 }],
  ["GREY Moody", "muted", "Dark moody grey",
    { exposure: -0.14, contrast: 18, highlights: 4, shadows: -6, whites: -8, blacks: -16,
      saturation: -36, vibrance: 6, temperature: -8, tint: 2, clarity: 10, sharpen: 18,
      redSat: -22, orangeSat: -16, greenSat: -22, blueSat: -10, magentaSat: -18,
      grain: 14, vignette: -22, shadowTone: -14, highlightTone: -4 }],

  // ============ THE BLACK COLLECTION ============
  ["Black Classic", "black", "Polished deep contrast black look",
    { exposure: -0.10, contrast: 32, highlights: -8, shadows: -4, whites: 4, blacks: -32,
      saturation: -22, vibrance: 4, temperature: -4, tint: 2, clarity: 18, sharpen: 22,
      redHue: 4, orangeHue: -2,
      redSat: -16, orangeSat: -10, yellowSat: -22, greenSat: -22,
      aquaSat: -10, blueSat: -8, purpleSat: -10, magentaSat: -12,
      redLum: -4, orangeLum: -6, yellowLum: -10, greenLum: -8, blueLum: -12,
      shadowTone: -16, midTone: -4, highlightTone: -2,
      vignette: -22, grain: 8 }],
  ["Black Film", "black", "Matte film black with grain and lift",
    { exposure: -0.06, contrast: 16, highlights: -12, shadows: 4, whites: -8, blacks: -10,
      saturation: -28, vibrance: 6, temperature: -6, tint: 4, clarity: 6, sharpen: 14,
      redHue: 6, orangeHue: -4, blueHue: -4,
      redSat: -22, orangeSat: -16, yellowSat: -26, greenSat: -28,
      aquaSat: -14, blueSat: -10, purpleSat: -14, magentaSat: -16,
      redLum: -8, orangeLum: -10, yellowLum: -16, greenLum: -14, blueLum: -10,
      shadowTone: -8, midTone: -2, highlightTone: -6,
      grain: 24, vignette: -16 }],
  ["Black Editorial", "black", "High-fashion sharp black",
    { exposure: -0.04, contrast: 28, highlights: -16, shadows: 8, whites: -2, blacks: -22,
      saturation: -36, vibrance: 2, temperature: -8, tint: 0, clarity: 22, sharpen: 28,
      redHue: 4, orangeHue: -2,
      redSat: -28, orangeSat: -22, yellowSat: -32, greenSat: -32,
      aquaSat: -18, blueSat: -16, purpleSat: -18, magentaSat: -22,
      redLum: -6, orangeLum: -8, yellowLum: -14, greenLum: -12, blueLum: -14,
      shadowTone: -18, midTone: -6, highlightTone: -4,
      vignette: -14, faceRetouch: 14 }],
  ["Black Moody", "black", "Dark atmospheric moody",
    { exposure: -0.18, contrast: 24, highlights: 4, shadows: -10, whites: -10, blacks: -28,
      saturation: -24, vibrance: 8, temperature: -10, tint: 3, clarity: 14, sharpen: 18,
      redHue: 6, orangeHue: -2, blueHue: -6,
      redSat: -18, orangeSat: -14, yellowSat: -24, greenSat: -26,
      aquaSat: -10, blueSat: -4, purpleSat: -10, magentaSat: -14,
      redLum: -10, orangeLum: -12, yellowLum: -18, greenLum: -16, blueLum: -8,
      shadowTone: -22, midTone: -8, highlightTone: -8,
      grain: 16, vignette: -28, noiseReduction: 6 }],
  ["Black Urban", "black", "City street dark cinematic",
    { exposure: -0.12, contrast: 30, highlights: 10, shadows: -6, whites: 4, blacks: -26,
      saturation: -18, vibrance: 6, temperature: -16, tint: 6, clarity: 24, sharpen: 26,
      redHue: 4, blueHue: -8, aquaHue: -4,
      redSat: -14, orangeSat: -10, yellowSat: -24, greenSat: -30,
      aquaSat: -6, blueSat: 4, purpleSat: -6, magentaSat: -10,
      redLum: -10, orangeLum: -10, yellowLum: -16, greenLum: -18, blueLum: -8,
      shadowTone: -22, midTone: -2, highlightTone: 4,
      vignette: -22, grain: 10, dehaze: 14 }],
  ["Black Skin Portrait", "black", "Dark portrait, skin tones preserved",
    { exposure: -0.08, contrast: 18, highlights: -22, shadows: 14, whites: -4, blacks: -22,
      saturation: -16, vibrance: 14, temperature: 4, tint: 5, clarity: 8, sharpen: 18,
      redHue: 4, orangeHue: -3,
      redSat: -4, orangeSat: -2, yellowSat: -22, greenSat: -28,
      aquaSat: -16, blueSat: -10, purpleSat: -14, magentaSat: -8,
      redLum: -2, orangeLum: -4, yellowLum: -16, greenLum: -16, blueLum: -10,
      shadowTone: -14, midTone: -4, highlightTone: 4,
      vignette: -12, faceRetouch: 18, noiseReduction: 8 }],

  // ============ THE MOODY COLLECTION ============
  ["Moody Classic", "moody", "Balanced moody portrait look",
    { exposure: -0.10, contrast: 22, highlights: -16, shadows: 18, whites: -8, blacks: -18,
      saturation: -16, vibrance: 14, temperature: 4, tint: 4, clarity: 12, sharpen: 18,
      redHue: 4, orangeHue: -3, blueHue: -4,
      redSat: -10, orangeSat: -8, yellowSat: -22, greenSat: -22,
      aquaSat: -10, blueSat: -4, purpleSat: -8, magentaSat: -10,
      redLum: -6, orangeLum: -8, yellowLum: -16, greenLum: -14, blueLum: -8,
      shadowTone: -16, midTone: -2, highlightTone: -4,
      vignette: -18, grain: 10 }],
  ["Moody Forest", "moody", "Deep greens and outdoor mood",
    { exposure: -0.06, contrast: 18, highlights: -22, shadows: 14, whites: -10, blacks: -16,
      saturation: -18, vibrance: 12, temperature: -4, tint: 6, clarity: 16, sharpen: 22,
      redHue: 6, orangeHue: -4, greenHue: -10, aquaHue: -6,
      redSat: -12, orangeSat: -8, yellowSat: -28, greenSat: -10,
      aquaSat: -14, blueSat: -8, purpleSat: -10, magentaSat: -12,
      redLum: -8, orangeLum: -10, yellowLum: -22, greenLum: -10, blueLum: -10,
      shadowTone: -18, midTone: -6, highlightTone: -2,
      vignette: -22, grain: 12, dehaze: 10 }],
  ["Moody Wedding", "moody", "Elegant moody wedding tones",
    { exposure: -0.04, contrast: 14, highlights: -28, shadows: 22, whites: -6, blacks: -22,
      saturation: -14, vibrance: 12, temperature: 6, tint: 6, clarity: 4, sharpen: 14,
      redHue: 4, orangeHue: -2,
      redSat: -8, orangeSat: -2, yellowSat: -22, greenSat: -22,
      aquaSat: -12, blueSat: -10, purpleSat: -8, magentaSat: -6,
      redLum: -2, orangeLum: -4, yellowLum: -16, greenLum: -14, blueLum: -10,
      shadowTone: -14, midTone: -2, highlightTone: 4,
      vignette: -16, grain: 8, faceRetouch: 16 }],
  ["Moody Earth", "moody", "Warm earthy moody",
    { exposure: -0.08, contrast: 20, highlights: -14, shadows: 14, whites: -6, blacks: -18,
      saturation: -10, vibrance: 14, temperature: 12, tint: 8, clarity: 14, sharpen: 18,
      redHue: 4, orangeHue: -4, yellowHue: -8,
      redSat: -4, orangeSat: 2, yellowSat: -14, greenSat: -22,
      aquaSat: -16, blueSat: -12, purpleSat: -10, magentaSat: -10,
      redLum: -4, orangeLum: -6, yellowLum: -14, greenLum: -16, blueLum: -10,
      shadowTone: -10, midTone: 4, highlightTone: 8,
      vignette: -18, grain: 10 }],
  ["Moody Blue", "moody", "Cool blue cinematic moody",
    { exposure: -0.10, contrast: 22, highlights: -10, shadows: 12, whites: -8, blacks: -22,
      saturation: -16, vibrance: 12, temperature: -18, tint: 8, clarity: 16, sharpen: 22,
      redHue: 4, blueHue: -8, aquaHue: -6,
      redSat: -10, orangeSat: -8, yellowSat: -24, greenSat: -22,
      aquaSat: -4, blueSat: 4, purpleSat: -6, magentaSat: -10,
      redLum: -8, orangeLum: -10, yellowLum: -18, greenLum: -16, blueLum: -6,
      shadowTone: -22, midTone: -4, highlightTone: 6,
      vignette: -22, grain: 12 }],
  ["Moody Vintage", "moody", "Faded moody film vintage",
    { exposure: -0.04, contrast: 8, highlights: -16, shadows: 22, whites: -12, blacks: -22,
      saturation: -22, vibrance: 8, temperature: 8, tint: 6, clarity: 4, sharpen: 12,
      redHue: 6, orangeHue: -4, blueHue: -6,
      redSat: -16, orangeSat: -10, yellowSat: -26, greenSat: -28,
      aquaSat: -14, blueSat: -10, purpleSat: -14, magentaSat: -16,
      redLum: -8, orangeLum: -10, yellowLum: -18, greenLum: -16, blueLum: -10,
      shadowTone: -8, midTone: -4, highlightTone: 8,
      grain: 22, vignette: -16 }],

  // ============ THE FAMILY COLLECTION ============
  ["Family Warm", "family", "Warm gentle family glow",
    { exposure: 0.16, contrast: -2, highlights: -22, shadows: 24, whites: 14, blacks: -14,
      saturation: -4, vibrance: 18, temperature: 14, tint: 6, clarity: -8, sharpen: 12,
      redHue: -4, orangeHue: -3, yellowHue: -4,
      redSat: -2, orangeSat: 8, yellowSat: 4, greenSat: -8,
      aquaSat: -6, blueSat: -4, purpleSat: -4, magentaSat: 6,
      redLum: 2, orangeLum: 4, yellowLum: 4,
      shadowTone: -2, midTone: 4, highlightTone: 8,
      faceRetouch: 14, grain: 4 }],
  ["Family Bright", "family", "Clean bright family tones",
    { exposure: 0.26, contrast: 4, highlights: -20, shadows: 22, whites: 18, blacks: -12,
      saturation: 0, vibrance: 22, temperature: 8, tint: 4, clarity: -4, sharpen: 14,
      redHue: -2, orangeHue: -2,
      redSat: 4, orangeSat: 12, yellowSat: 8, greenSat: 4,
      aquaSat: 6, blueSat: 4, purpleSat: 0, magentaSat: 6,
      redLum: 2, orangeLum: 4, yellowLum: 4,
      shadowTone: -2, midTone: 2, highlightTone: 6,
      faceRetouch: 12 }],
  ["Family Soft", "family", "Airy soft family portraits",
    { exposure: 0.30, contrast: -10, highlights: -34, shadows: 30, whites: 18, blacks: -22,
      saturation: -12, vibrance: 14, temperature: 10, tint: 6, clarity: -16, sharpen: 8,
      redHue: -2, orangeHue: -3,
      redSat: -4, orangeSat: 4, yellowSat: -2, greenSat: -10,
      aquaSat: -8, blueSat: -10, purpleSat: -6, magentaSat: 2,
      redLum: 4, orangeLum: 6, yellowLum: 4,
      highlightTone: 8, shadowTone: -4,
      faceRetouch: 18, grain: 6 }],
  ["Family Outdoor", "family", "Outdoor family natural",
    { exposure: 0.14, contrast: 8, highlights: -18, shadows: 18, whites: 10, blacks: -8,
      saturation: 2, vibrance: 22, temperature: 6, tint: 4, clarity: 4, sharpen: 18,
      redHue: -2, orangeHue: -2, greenHue: -8, aquaHue: -4,
      redSat: 2, orangeSat: 8, yellowSat: 8, greenSat: 12,
      aquaSat: 8, blueSat: 6, purpleSat: 0, magentaSat: 4,
      redLum: 2, greenLum: 2,
      shadowTone: -4, midTone: 2, highlightTone: 6,
      faceRetouch: 12 }],
  ["Family Vintage", "family", "Nostalgic family memories",
    { exposure: 0.10, contrast: 6, highlights: -22, shadows: 22, whites: 6, blacks: -14,
      saturation: -10, vibrance: 12, temperature: 18, tint: 8, clarity: -6, sharpen: 12,
      redHue: 4, orangeHue: -4, yellowHue: -6,
      redSat: -6, orangeSat: 8, yellowSat: -2, greenSat: -16,
      aquaSat: -10, blueSat: -8, purpleSat: -6, magentaSat: 4,
      redLum: -2, orangeLum: 4, yellowLum: -4,
      shadowTone: 4, midTone: 6, highlightTone: 10,
      grain: 14, vignette: -10, faceRetouch: 14 }],
  ["Family Cream", "family", "Creamy elegant family tone",
    { exposure: 0.18, contrast: -8, highlights: -28, shadows: 26, whites: 12, blacks: -16,
      saturation: -14, vibrance: 16, temperature: 16, tint: 8, clarity: -12, sharpen: 10,
      redHue: -2, orangeHue: -2,
      redSat: -2, orangeSat: 8, yellowSat: -8, greenSat: -10,
      aquaSat: -12, blueSat: -10, purpleSat: -6, magentaSat: 2,
      redLum: 4, orangeLum: 6, yellowLum: -2,
      shadowTone: -2, midTone: 4, highlightTone: 12,
      faceRetouch: 18, grain: 6 }],

  // ============ THE GREY COLLECTION (Extended) ============
  ["GREY Cinematic", "muted", "Cinematic grey grade",
    { exposure: -0.04, contrast: 22, highlights: -8, shadows: 8, whites: -2, blacks: -18,
      saturation: -38, vibrance: 4, temperature: -8, tint: 2, clarity: 14, sharpen: 22,
      redHue: 4, orangeHue: -2, blueHue: -6,
      redSat: -22, orangeSat: -16, yellowSat: -28, greenSat: -28,
      aquaSat: -14, blueSat: -10, purpleSat: -14, magentaSat: -18,
      redLum: -6, orangeLum: -8, yellowLum: -14, greenLum: -12, blueLum: -10,
      shadowTone: -16, midTone: -2, highlightTone: 4,
      vignette: -16, grain: 8 }],
  ["GREY Wedding", "muted", "Bridal soft grey",
    { exposure: 0.04, contrast: 8, highlights: -22, shadows: 22, whites: -2, blacks: -14,
      saturation: -32, vibrance: 8, temperature: -2, tint: 4, clarity: 0, sharpen: 12,
      redHue: 4, orangeHue: -2,
      redSat: -16, orangeSat: -10, yellowSat: -26, greenSat: -26,
      aquaSat: -14, blueSat: -10, purpleSat: -14, magentaSat: -10,
      redLum: -2, orangeLum: -4, yellowLum: -14, greenLum: -14, blueLum: -8,
      shadowTone: -8, midTone: 0, highlightTone: 4,
      grain: 6, faceRetouch: 16 }],
  ["GREY Outdoor", "muted", "Outdoor desaturated grey",
    { exposure: 0.04, contrast: 12, highlights: -18, shadows: 16, whites: 0, blacks: -10,
      saturation: -34, vibrance: 8, temperature: -4, tint: 2, clarity: 8, sharpen: 18,
      redHue: 4, blueHue: -4, greenHue: -8,
      redSat: -16, orangeSat: -12, yellowSat: -26, greenSat: -22,
      aquaSat: -10, blueSat: -8, purpleSat: -12, magentaSat: -14,
      redLum: -4, orangeLum: -6, yellowLum: -14, greenLum: -14, blueLum: -8,
      shadowTone: -12, midTone: -2, highlightTone: 4,
      grain: 8 }],
  ["GREY Soft", "muted", "Soft grey portrait",
    { exposure: 0.10, contrast: -4, highlights: -24, shadows: 22, whites: -2, blacks: -16,
      saturation: -36, vibrance: 6, temperature: 2, tint: 4, clarity: -6, sharpen: 10,
      redHue: 4, orangeHue: -2,
      redSat: -14, orangeSat: -8, yellowSat: -26, greenSat: -28,
      aquaSat: -14, blueSat: -10, purpleSat: -12, magentaSat: -10,
      redLum: -2, orangeLum: -4, yellowLum: -16, greenLum: -16, blueLum: -10,
      shadowTone: -8, midTone: -2, highlightTone: 4,
      grain: 6, faceRetouch: 14 }],

  // ============ THE GENESIS COLLECTION ============
  ["Genesis Natural", "genesis", "Natural rich color genesis",
    { exposure: 0.06, contrast: 12, highlights: -18, shadows: 18, whites: 6, blacks: -8,
      saturation: 2, vibrance: 22, temperature: 4, tint: 4, clarity: 8, sharpen: 18,
      redHue: -2, orangeHue: -3, greenHue: -8, aquaHue: -4,
      redSat: 4, orangeSat: 12, yellowSat: 8, greenSat: 10,
      aquaSat: 12, blueSat: 8, purpleSat: 4, magentaSat: 6,
      shadowTone: -4, midTone: 2, highlightTone: 6 }],
  ["Genesis Earth", "genesis", "Earthy genesis tones",
    { exposure: 0.04, contrast: 14, highlights: -16, shadows: 16, whites: 4, blacks: -10,
      saturation: 0, vibrance: 20, temperature: 14, tint: 6, clarity: 10, sharpen: 18,
      redHue: 4, orangeHue: -3, yellowHue: -8, greenHue: -8,
      redSat: 4, orangeSat: 14, yellowSat: 4, greenSat: -6,
      aquaSat: -8, blueSat: -6, purpleSat: -2, magentaSat: 4,
      redLum: 0, orangeLum: 2, yellowLum: -6, greenLum: -8,
      shadowTone: -6, midTone: 4, highlightTone: 8,
      vignette: -10 }],
  ["Genesis Glow", "genesis", "Warm genesis golden glow",
    { exposure: 0.14, contrast: 6, highlights: -24, shadows: 22, whites: 10, blacks: -12,
      saturation: -2, vibrance: 22, temperature: 16, tint: 6, clarity: 0, sharpen: 14,
      redHue: -2, orangeHue: -3,
      redSat: 4, orangeSat: 14, yellowSat: 8, greenSat: 4,
      aquaSat: 4, blueSat: -2, purpleSat: 0, magentaSat: 6,
      redLum: 2, orangeLum: 4, yellowLum: 2,
      shadowTone: -2, midTone: 4, highlightTone: 12,
      faceRetouch: 14 }],
  ["Genesis Travel", "genesis", "Vivid travel genesis",
    { exposure: 0.06, contrast: 16, highlights: -22, shadows: 18, whites: 10, blacks: -8,
      saturation: 4, vibrance: 28, temperature: 6, tint: 4, clarity: 12, sharpen: 22,
      redHue: -2, orangeHue: -3, blueHue: -4, aquaHue: -6,
      redSat: 6, orangeSat: 14, yellowSat: 10, greenSat: 12,
      aquaSat: 18, blueSat: 14, purpleSat: 4, magentaSat: 8,
      shadowTone: -8, midTone: 2, highlightTone: 8,
      dehaze: 12 }],
  ["Genesis Portrait", "genesis", "Genesis portrait look",
    { exposure: 0.10, contrast: 8, highlights: -22, shadows: 22, whites: 8, blacks: -10,
      saturation: -2, vibrance: 22, temperature: 8, tint: 6, clarity: -4, sharpen: 16,
      redHue: -3, orangeHue: -3,
      redSat: -2, orangeSat: 12, yellowSat: 4, greenSat: -4,
      aquaSat: -4, blueSat: -2, purpleSat: -2, magentaSat: 4,
      redLum: 2, orangeLum: 4, yellowLum: 0,
      shadowTone: -4, midTone: 2, highlightTone: 8,
      faceRetouch: 16, noiseReduction: 6 }],
  ["Genesis Cinematic", "genesis", "Cinematic genesis grade",
    { exposure: -0.04, contrast: 22, highlights: -10, shadows: -4, whites: 6, blacks: 12,
      saturation: -8, vibrance: 16, temperature: 6, tint: 4, clarity: 14, sharpen: 22,
      redHue: 2, orangeHue: -3, blueHue: -6, aquaHue: -6,
      redSat: 6, orangeSat: 14, yellowSat: -4, greenSat: -10,
      aquaSat: 16, blueSat: 12, purpleSat: 4, magentaSat: 6,
      shadowTone: -22, midTone: -2, highlightTone: 14,
      vignette: -18 }],

  // ============ CALIBRATED / AI ENGINE ============
  ["AI Subject Boost", "featured", "Subject-isolated enhancement",
    { exposure: 0.10, contrast: 8, highlights: -18, shadows: 22, whites: 8, blacks: -8,
      saturation: -2, vibrance: 22, temperature: 4, tint: 4, clarity: 8, sharpen: 22,
      orangeSat: 10, orangeHue: -2, redSat: -4,
      faceRetouch: 16, noiseReduction: 10, highlightTone: 4, shadowTone: -2 }],
  ["AI Sky Drama", "featured", "Sky-targeted contrast and saturation",
    { exposure: 0.04, contrast: 18, highlights: -26, shadows: 14, whites: 10, blacks: -4,
      saturation: 4, vibrance: 22, temperature: -4, tint: 2, clarity: 14, sharpen: 18,
      blueSat: 20, blueHue: -8, aquaSat: 18, aquaHue: -6,
      dehaze: 22, vignette: -10 }],
  ["AI Background Soften", "featured", "Subject-pop with soft backdrop",
    { exposure: 0.08, contrast: 6, highlights: -16, shadows: 20, whites: 6, blacks: -10,
      saturation: -4, vibrance: 18, temperature: 6, tint: 4, clarity: -4, sharpen: 14,
      bgBlur: 26, faceRetouch: 14, noiseReduction: 8,
      highlightTone: 4, shadowTone: -2 }],
  ["AI Skin Smooth", "featured", "Calibrated skin retouch",
    { exposure: 0.12, contrast: -4, highlights: -22, shadows: 24, whites: 8, blacks: -12,
      saturation: -6, vibrance: 18, temperature: 8, tint: 5, clarity: -10, sharpen: 12,
      orangeSat: 8, redSat: -8, magentaSat: 4,
      faceRetouch: 24, noiseReduction: 12, highlightTone: 6 }],
];

const state = {
  photos: [],
  activeId: null,
  adjustments: { ...defaultAdjustments },
  rotation: 0,
  activePreset: null,
  mask: "none",
  showBefore: false,
  split: false,
  crop: false,
  zoom: "fit",
  loupe: false,
  mode: "library",
  logoImage: null,
  clipboardEdit: null,
  markClipboard: null,
  viewTool: "hand",
  panX: 0,
  panY: 0,
  isPanning: false,
  panStart: null,
  drawingMark: null,
  selectedMarkIdx: null,
  dragHandle: null,
  toneCurvePoints: [{x:0,y:0},{x:128,y:128},{x:255,y:255}],
  toneCurveLUT: null,
  history: [],
  redo: [],
  snapshots: [],
  historyArmed: false,
  exportFormat: localStorage.getItem("darkroom-export-format") || "png",
  customPresets: JSON.parse(localStorage.getItem("darkroom-presets") || "[]"),
  interacting: false,
  fullResolution: false,
};

const canvas = $("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const beforeCanvas = $("beforeCanvas");
const beforeCtx = beforeCanvas.getContext("2d");
const annotationCanvas = $("annotationCanvas");
const annotationCtx = annotationCanvas.getContext("2d");
const histogram = $("histogram");
const histCtx = histogram.getContext("2d");
const THUMB_MAX_EDGE = 200;
const PREVIEW_MAX_EDGE = 1500;
let scheduledRender = 0;
let scheduledFilmstripRender = 0;
let interactionEndTimer = 0;

// LRU cache: keep at most this many decoded preview images in memory at once.
// A 2560px JPEG decoded = ~17MB. At 5 photos: ~85MB max. (Lightroom uses same limit.)
// When evicted, photo.url still points to the disk-cached JPEG so reloading is fast.
const PREVIEW_LRU_MAX = 5;
const previewLRU = []; // photo ids, oldest first

function touchPreviewLRU(photoId) {
  const idx = previewLRU.indexOf(photoId);
  if (idx !== -1) previewLRU.splice(idx, 1);
  previewLRU.push(photoId);
  while (previewLRU.length > PREVIEW_LRU_MAX) {
    const evictId = previewLRU.shift();
    const evictPhoto = state.photos.find((p) => p.id === evictId);
    if (evictPhoto) {
      evictPhoto.previewImage = null;
      evictPhoto._thumbPlaceholder = null;
      evictPhoto._loadingPreview = false;
    }
  }
}

function clamp(value, min = 0, max = 255) {
  return Math.max(min, Math.min(max, value));
}

function lerp(a, b, amount) {
  return a + (b - a) * amount;
}

function smoothstep(edge0, edge1, value) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function currentExportFormat() {
  return $("exportFormat")?.value || state.exportFormat || "png";
}

function exportFileExtension() {
  return currentExportFormat() === "jpeg" ? ".jpg" : ".png";
}

function exportMimeType() {
  return currentExportFormat() === "jpeg" ? "image/jpeg" : "image/png";
}

function exportQualityValue() {
  return Number($("exportQuality")?.value || 100) / 100;
}

function exportBlob(canvasElement) {
  return new Promise((resolve) => {
    const mimeType = exportMimeType();
    if (mimeType === "image/jpeg") {
      canvasElement.toBlob(resolve, mimeType, exportQualityValue());
      return;
    }
    canvasElement.toBlob(resolve, mimeType);
  });
}

function syncExportControls() {
  const format = currentExportFormat();
  const quality = $("exportQuality");
  if (quality) quality.disabled = format !== "jpeg";
  if ($("exportQualityOut")) $("exportQualityOut").textContent = quality ? quality.value : "100";
  localStorage.setItem("darkroom-export-format", format);
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

function colorBand(hue) {
  if (hue < 20 || hue >= 340) return "red";
  if (hue < 50) return "orange";
  if (hue < 75) return "yellow";
  if (hue < 165) return "green";
  if (hue < 195) return "aqua";
  if (hue < 255) return "blue";
  if (hue < 295) return "purple";
  return "magenta";
}

function activePhoto() {
  return state.photos.find((photo) => photo.id === state.activeId);
}

function activePhotoIndex() {
  return state.photos.findIndex((photo) => photo.id === state.activeId);
}

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `photo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function selectPhotoById(id) {
  const photo = state.photos.find((item) => item.id === id);
  if (!photo) return;
  persistPhotoEdit();
  state.activeId = photo.id;
  state.selectedMarkIdx = null;
  touchPreviewLRU(photo.id); // keep active photo pinned at top of LRU
  state.zoom = "fit";
  resetPan();
  resetEditForPhoto(photo);
  renderFilmstrip();
  render();
  updateLocalMarkPanel();
  prefetchAdjacentPhotos();
}

function prefetchAdjacentPhotos() {
  if (!window.darkroomRaw) return;
  const idx = activePhotoIndex();
  if (idx === -1) return;
  [idx + 1, idx - 1, idx + 2]
    .filter(i => i >= 0 && i < state.photos.length)
    .map(i => state.photos[i])
    .filter(p => p && p.rawPath && !p.url && !p._prefetching && !p._loadingPreview)
    .slice(0, 2)
    .forEach(p => {
      p._prefetching = true;
      window.darkroomRaw.convert(p.rawPath)
        .then(url => { p.url = url; p._prefetching = false; })
        .catch(() => { p._prefetching = false; });
    });
}

function selectRelativePhoto(direction) {
  if (state.photos.length < 2) return;
  const currentIndex = activePhotoIndex();
  const safeIndex = currentIndex === -1 ? 0 : currentIndex;
  const nextIndex = (safeIndex + direction + state.photos.length) % state.photos.length;
  selectPhotoById(state.photos[nextIndex].id);
}

function scrollActiveThumbIntoView() {
  const activeThumb = document.querySelector(".thumb.active");
  if (!activeThumb) return;
  activeThumb.scrollIntoView({ block: "nearest", inline: "center" });
}

function resetPan() {
  state.panX = 0;
  state.panY = 0;
  applyViewerTransform();
}

function applyViewerTransform() {
  const stage = $("canvasStage");
  const viewer = $("viewer");
  const stageW = stage.offsetWidth || 0;
  const stageH = stage.offsetHeight || 0;
  const maxX = Math.max(0, (stageW - viewer.clientWidth) / 2);
  const maxY = Math.max(0, (stageH - viewer.clientHeight) / 2);
  state.panX = Math.max(-maxX, Math.min(maxX, state.panX));
  state.panY = Math.max(-maxY, Math.min(maxY, state.panY));
  const translate = `${Math.round(state.panX)}px ${Math.round(state.panY)}px`;
  stage.style.translate = translate;
}

function setViewTool(tool) {
  state.viewTool = tool;
  document.querySelectorAll("[data-view-tool]").forEach((button) => {
    button.classList.toggle("active", button.dataset.viewTool === tool);
  });
  $("viewer").classList.toggle("marking", tool !== "hand");
}

function activeMarks() {
  const photo = activePhoto();
  if (!photo) return [];
  if (!photo.marks) photo.marks = [];
  return photo.marks;
}

function createPreviewImage(image) {
  return image;
}

function createThumbUrl(image) {
  const maxEdge = Math.max(image.naturalWidth, image.naturalHeight);
  const scale = Math.min(1, THUMB_MAX_EDGE / maxEdge);
  const w = Math.max(1, Math.round(image.naturalWidth * scale));
  const h = Math.max(1, Math.round(image.naturalHeight * scale));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  c.getContext("2d").drawImage(image, 0, 0, w, h);
  return c.toDataURL("image/jpeg", 0.75);
}

function scheduleRender() {
  if (scheduledRender) cancelAnimationFrame(scheduledRender);
  scheduledRender = requestAnimationFrame(() => {
    scheduledRender = 0;
    render();
  });
}

function scheduleFilmstripRender() {
  if (scheduledFilmstripRender) cancelAnimationFrame(scheduledFilmstripRender);
  scheduledFilmstripRender = requestAnimationFrame(() => {
    scheduledFilmstripRender = 0;
    renderFilmstrip();
  });
}

function snapshot() {
  const photo = activePhoto();
  return {
    activeId: state.activeId,
    adjustments: { ...state.adjustments },
    rotation: state.rotation,
    activePreset: state.activePreset,
    crop: photo?.crop ? { ...photo.crop } : null,
  };
}

function restoreSnapshot(snap) {
  state.activeId = snap.activeId;
  state.adjustments = { ...defaultAdjustments, ...snap.adjustments };
  state.rotation = snap.rotation;
  state.activePreset = snap.activePreset;
  const photo = activePhoto();
  if (photo) {
    if (snap.crop) photo.crop = { ...snap.crop };
    else delete photo.crop;
  }
  syncControls();
  renderPresets();
  renderFilmstrip();
  render();
}

function pushHistory() {
  state.history.push(snapshot());
  if (state.history.length > 40) state.history.shift();
  state.redo = [];
  updateHistoryBox();
}

function armHistory() {
  if (state.historyArmed) return;
  pushHistory();
  state.historyArmed = true;
}

function undo() {
  if (state.history.length === 0) return;
  state.redo.push(snapshot());
  restoreSnapshot(state.history.pop());
}

function redo() {
  if (state.redo.length === 0) return;
  state.history.push(snapshot());
  restoreSnapshot(state.redo.pop());
  updateHistoryBox();
}

function createSnapshot() {
  const photo = activePhoto();
  if (!photo) return;
  state.snapshots.push({ name: `${photo.name} snapshot ${state.snapshots.length + 1}`, snap: snapshot() });
  updateHistoryBox();
}

function updateHistoryBox() {
  const box = $("historyBox");
  if (!box) return;
  const start = Math.max(0, state.snapshots.length - 4);
  const items = state.snapshots.slice(start).map((item, index) => `<button data-snapshot="${start + index}">${item.name}</button>`).join("");
  box.innerHTML = `
    <div>Undo steps: ${state.history.length}</div>
    <div>Redo steps: ${state.redo.length}</div>
    <div class="snapshot-list">${items || "No snapshots yet."}</div>
  `;
  document.querySelectorAll("[data-snapshot]").forEach((button) => {
    button.addEventListener("click", () => restoreSnapshot(state.snapshots[Number(button.dataset.snapshot)].snap));
  });
}

function buildControls() {
  Object.entries(controlGroups).forEach(([containerId, controls]) => {
    if (containerId === "hslControls") {
      $(containerId).innerHTML = renderHslTableHTML(controls);
    } else {
      $(containerId).innerHTML = controls.map(([key, label, min, max, step]) => `
        <div class="control">
          <label for="${key}">${label}</label>
          <input id="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${state.adjustments[key]}" />
          <output id="${key}Out">${state.adjustments[key]}</output>
        </div>
      `).join("");
    }

    controls.forEach(([key]) => {
      const input = $(key);
      if (!input) return;
      input.addEventListener("pointerdown", () => {
        armHistory();
        state.interacting = true;
      });
      input.addEventListener("focus", armHistory);
      input.addEventListener("input", (event) => {
        state.adjustments[key] = Number(event.target.value);
        const out = $(key + "Out");
        if (out) out.textContent = formatValue(key, state.adjustments[key]);
        scheduleRender();
      });
      const endInteraction = () => {
        state.interacting = false;
        state.historyArmed = false;
        scheduleRender();
      };
      input.addEventListener("change", endInteraction);
      input.addEventListener("pointerup", endInteraction);
      input.addEventListener("pointercancel", endInteraction);
    });
  });
}

function renderHslTableHTML(controls) {
  // controls is the flat list [[redHue,...], [redSat,...], [redLum,...], [orangeHue,...], ...]
  // Group by color (3 entries each) so we can lay them out as one row per color.
  const colors = [
    ["red",     "Red"],
    ["orange",  "Orange"],
    ["yellow",  "Yellow"],
    ["green",   "Green"],
    ["aqua",    "Aqua"],
    ["blue",    "Blue"],
    ["purple",  "Purple"],
    ["magenta", "Magenta"],
  ];
  const byKey = Object.fromEntries(controls.map((c) => [c[0], c]));
  const rangeFor = (key) => {
    const c = byKey[key];
    if (!c) return "";
    const [, , min, max, step] = c;
    return `<input id="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${state.adjustments[key]}" />`;
  };
  const outFor = (key) => `<output id="${key}Out" class="hsl-out">${state.adjustments[key] || 0}</output>`;
  const rows = colors.map(([slug, label]) => `
    <div class="hsl-row" data-color="${slug}">
      <span class="hsl-label"><span class="dot dot-${slug}"></span>${label}</span>
      <div class="hsl-cell hsl-hue">${rangeFor(slug + "Hue")}${outFor(slug + "Hue")}</div>
      <div class="hsl-cell hsl-sat">${rangeFor(slug + "Sat")}${outFor(slug + "Sat")}</div>
      <div class="hsl-cell hsl-lum">${rangeFor(slug + "Lum")}${outFor(slug + "Lum")}</div>
    </div>
  `).join("");
  return `
    <div class="hsl-table">
      <div class="hsl-header">
        <span></span>
        <span>Hue</span>
        <span>Saturation</span>
        <span>Luminance</span>
      </div>
      ${rows}
    </div>
  `;
}

function formatValue(key, value) {
  if (key === "exposure") return value.toFixed(2);
  if (key.includes("watermark")) return value.toString();
  return Math.round(value).toString();
}

function syncControls() {
  Object.values(controlGroups).flat().forEach(([key]) => {
    const input = $(key);
    const output = $(key + "Out");
    if (input) input.value = state.adjustments[key];
    if (output) output.textContent = formatValue(key, state.adjustments[key]);
  });
}

function allPresets() {
  return [
    ...starterPresets.map(([name, category, desc, values]) => ({ name, category, desc, values, builtIn: true })),
    ...state.customPresets.map((preset) => ({ category: "custom", ...preset })),
  ];
}

function renderPresets() {
  const category = $("presetCategory")?.value || "all";
  const filtered = allPresets().filter((preset) => category === "all" || preset.category === category);
  const select = $("presetSelect");
  if (!select) return;
  select.innerHTML = filtered.map((preset) => `
    <option value="${preset.name}" ${state.activePreset === preset.name ? "selected" : ""}>
      ${preset.name} - ${preset.desc || "Custom preset"}
    </option>
  `).join("");
  $("presetQuickList").innerHTML = filtered.map((preset) => `
    <button class="${state.activePreset === preset.name ? "active" : ""}" data-quick-preset="${preset.name}">
      ${preset.name}
    </button>
  `).join("");
  document.querySelectorAll("[data-quick-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      $("presetSelect").value = button.dataset.quickPreset;
      applyPreset(selectedPreset());
    });
  });
}

function selectedPreset() {
  return allPresets().find((preset) => preset.name === $("presetSelect").value);
}

function applyPreset(preset, saveHistory = true) {
  if (!preset) return;
  if (saveHistory) pushHistory();
  if (state.adjustments.presetAmount === 0) state.adjustments.presetAmount = 100;
  const amount = state.adjustments.presetAmount / 100;
  Object.keys(defaultAdjustments).forEach((key) => {
    if (key.startsWith("watermark") || key === "presetAmount") return;
    const next = preset.values[key] ?? 0;
    state.adjustments[key] = lerp(0, next, amount);
  });
  state.activePreset = preset.name;
  $("statusText").textContent = `Preset applied: ${preset.name}`;
  syncControls();
  renderPresets();
  render();
}

function resetEditForPhoto(photo) {
  state.adjustments = { ...defaultAdjustments, ...(photo.edits || {}) };
  state.rotation = photo.rotation || 0;
  state.activePreset = photo.activePreset || null;
  syncControls();
  renderPresets();
}

function persistPhotoEdit() {
  const photo = activePhoto();
  if (!photo) return;
  photo.edits = { ...state.adjustments };
  photo.rotation = state.rotation;
  photo.activePreset = state.activePreset;
  $("editedCount").textContent = state.photos.filter((item) => item.edits).length;
}

function importPhotos(files) {
  if (!files || files.length === 0) return;

  // RAW formats: converted via qlmanage thumbnail + lazy sips full-res
  const RAW_EXTS = new Set([".cr3",".cr2",".nef",".arw",".raf",".dng",".rw2",".orf",".pef",".srw",".nrw",".3fr",".mef",".x3f",".iiq",".rwl"]);
  // Formats sips can convert but browser can't reliably decode directly (HEIC, TIFF)
  const SIPS_EXTS = new Set([".heic",".heif",".tif",".tiff"]);
  const OK_EXTS   = new Set([".jpg",".jpeg",".png",".webp"]);
  const MAX_CONCURRENT = 4; // max parallel sips jobs; higher hurts SD card I/O throughput

  const hadActivePhoto = Boolean(activePhoto());
  // pre: skipped before queue (not in total); in: skipped inside queue (in total)
  let imported = 0, skippedDuplicate = 0, skippedFormat = 0, unsupported = 0, failed = 0;
  let pending = 0, total = 0;

  function updateStatus() {
    const remaining = total - imported - failed - unsupported; // only in-queue items
    const parts = [`${imported} of ${total} imported`];
    if (remaining > 0) parts.push(`${remaining} processing`);
    if (skippedDuplicate > 0) parts.push(`${skippedDuplicate} already in library`);
    if (skippedFormat > 0) parts.push(`${skippedFormat} unsupported format`);
    if (failed > 0) parts.push(`${failed} failed`);
    $("statusText").textContent = parts.join(" · ");
  }

  function addPhotoFromImage(image, fileName, filePath, url, rawPath = null, fileSize = 0) {
    const thumbUrl = createThumbUrl(image);
    const photo = {
      id: makeId(),
      name: fileName,
      url: rawPath ? null : url,  // null for RAW: set lazily when user opens for editing
      rawPath: rawPath || null,
      thumbUrl,
      image: null,
      previewImage: null,
      width: image.naturalWidth,
      height: image.naturalHeight,
      previewWidth: image.naturalWidth,
      previewHeight: image.naturalHeight,
      path: filePath,
      fileSize,
    };
    image.src = "";
    state.photos.push(photo);
    if (!hadActivePhoto && imported === 0) {
      state.activeId = photo.id;
      resetEditForPhoto(photo);
      scheduleRender();
    }
    imported++;
    pending--;
    appendThumbToFilmstrip(photo);
    updateStatus();
    drainQueue();
  }

  // queue of {file, lowerName, filePath, ext} waiting to be decoded
  const queue = [];
  function drainQueue() {
    while (pending < MAX_CONCURRENT && queue.length > 0) {
      const { file, lowerName, filePath, ext } = queue.shift();
      pending++;

      if (RAW_EXTS.has(ext) || SIPS_EXTS.has(ext)) {
        const nativePath = file.path;
        if (!nativePath || !window.darkroomRaw) {
          unsupported++; pending--; updateStatus(); drainQueue(); return;
        }
        // Fast path: qlmanage thumbnail for import; full-res loads lazily on edit
        const thumbFn = window.darkroomRaw.convertThumb || window.darkroomRaw.convert;
        thumbFn(nativePath).then((thumbFileUrl) => {
          const img = new Image();
          img.onload = () => addPhotoFromImage(img, file.name, filePath, thumbFileUrl, nativePath, file.size);
          img.onerror = () => { failed++; pending--; updateStatus(); drainQueue(); };
          img.src = thumbFileUrl;
        }).catch(() => { failed++; pending--; updateStatus(); drainQueue(); });
        continue;
      }

      const url = URL.createObjectURL(file);
      const img = new Image();
      img.decoding = "async";
      img.onload = () => addPhotoFromImage(img, file.name, filePath, url, null, file.size);
      img.onerror = () => { URL.revokeObjectURL(url); failed++; pending--; updateStatus(); drainQueue(); };
      img.src = url;
    }
  }

  // classify files and build queue
  [...files].forEach((file) => {
    const lowerName = file.name.toLowerCase();
    const filePath = file.webkitRelativePath || file.name;
    const ext = lowerName.slice(lowerName.lastIndexOf("."));

    if (state.photos.some((p) => p.path === filePath)) { skippedDuplicate++; return; }
    if (!RAW_EXTS.has(ext) && !SIPS_EXTS.has(ext) && !OK_EXTS.has(ext) && !file.type.startsWith("image/")) {
      skippedFormat++; return;
    }

    total++;
    queue.push({ file, lowerName, filePath, ext });
  });

  updateStatus();
  drainQueue();
  $("fileInput").value = "";
}

function addGeneratedPhoto(dataUrl, name) {
  const image = new Image();
  image.onload = () => {
    const previewImage = createPreviewImage(image);
    const photo = {
      id: makeId(),
      name,
      url: dataUrl,
      image,
      previewImage,
      width: image.naturalWidth,
      height: image.naturalHeight,
      previewWidth: previewImage.width || image.naturalWidth,
      previewHeight: previewImage.height || image.naturalHeight,
      path: "AI generated edit",
    };
    state.photos.push(photo);
    state.activeId = photo.id;
    resetEditForPhoto(photo);
    renderFilmstrip();
    render();
  };
  image.src = dataUrl;
}

function appendThumbToFilmstrip(photo) {
  $("photoCount").textContent = state.photos.length;
  const strip = $("filmstrip");
  const div = document.createElement("div");
  div.className = "thumb" + (photo.id === state.activeId ? " active" : "");
  div.dataset.id = photo.id;
  div.title = photo.name;
  const img = document.createElement("img");
  img.src = photo.thumbUrl;   // tiny ~10KB thumbnail, not full-res
  img.alt = "";
  div.appendChild(img);
  div.addEventListener("click", () => selectPhotoById(photo.id));
  div.addEventListener("dblclick", () => { selectPhotoById(photo.id); switchMode("develop"); });
  strip.appendChild(div);
}

function renderFilmstrip() {
  $("photoCount").textContent = state.photos.length;
  $("filmstrip").innerHTML = state.photos.map((photo) => `
    <div class="thumb ${photo.id === state.activeId ? "active" : ""}" data-id="${photo.id}" title="${photo.name}">
      <img src="${photo.thumbUrl || photo.url}" alt="" />
    </div>
  `).join("");

  document.querySelectorAll(".thumb").forEach((thumb) => {
    thumb.addEventListener("click", () => selectPhotoById(thumb.dataset.id));
    thumb.addEventListener("dblclick", () => { selectPhotoById(thumb.dataset.id); switchMode("develop"); });
  });
  scrollActiveThumbIntoView();
  updateMetadata();
}

function updateMetadata() {
  const photo = activePhoto();
  if (!photo) {
    $("metadataBox").textContent = "No photo selected.";
    return;
  }
  const sizeStr = photo.fileSize ? (photo.fileSize / (1024 * 1024)).toFixed(1) + " MB" : "";
  $("metadataBox").innerHTML = `
    <div>${photo.name}</div>
    <div>${photo.path || photo.name}</div>
    <div>${photo.width} x ${photo.height}px${sizeStr ? " · " + sizeStr : ""}</div>
    <div>Rating: ${photo.rating || 0} / 5</div>
    <div>Status: ${photo.flag || "none"}</div>
  `;
  document.querySelectorAll("[data-rating]").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.rating) <= (photo.rating || 0));
  });
}

function ensurePreviewLoaded(photo) {
  if (photo.previewImage || photo._loadingPreview) return;
  photo._loadingPreview = true;
  // build thumb placeholder canvas once so renderBase can show something immediately
  if (!photo._thumbPlaceholder && photo.thumbUrl) {
    const pImg = new Image();
    pImg.onload = () => {
      const c = document.createElement("canvas");
      c.width = pImg.naturalWidth;
      c.height = pImg.naturalHeight;
      c.getContext("2d").drawImage(pImg, 0, 0);
      photo._thumbPlaceholder = c;
      scheduleRender();
    };
    pImg.src = photo.thumbUrl;
  }
  // RAW files have no url until first edit — convert on demand, result cached to disk
  if (photo.rawPath && !photo.url) {
    window.darkroomRaw.convert(photo.rawPath).then((previewUrl) => {
      photo.url = previewUrl;
      const img = new Image();
      img.onload = () => {
        photo.previewImage = createPreviewImage(img);
        photo.width = img.naturalWidth;
        photo.height = img.naturalHeight;
        photo.previewWidth = img.naturalWidth;
        photo.previewHeight = img.naturalHeight;
        if (photo.previewImage !== img) img.src = "";
        photo._loadingPreview = false;
        touchPreviewLRU(photo.id);
        scheduleRender();
      };
      img.onerror = () => { photo._loadingPreview = false; };
      img.src = previewUrl;
    }).catch(() => { photo._loadingPreview = false; });
    return;
  }
  const img = new Image();
  img.onload = () => {
    photo.previewImage = createPreviewImage(img);
    if (photo.previewImage !== img) img.src = "";
    photo._loadingPreview = false;
    touchPreviewLRU(photo.id);
    scheduleRender();
  };
  img.src = photo.url;
}

function renderBase(targetCanvas, targetCtx, photo) {
  if (!photo.previewImage) {
    ensurePreviewLoaded(photo);
    // draw thumb as blurry placeholder so canvas isn't blank
    if (photo._thumbPlaceholder) {
      targetCanvas.width = photo._thumbPlaceholder.width;
      targetCanvas.height = photo._thumbPlaceholder.height;
      targetCtx.drawImage(photo._thumbPlaceholder, 0, 0);
    }
    return;
  }
  const crop = photo.crop || { x: 0, y: 0, w: 1, h: 1 };
  const sourceImage = photo.previewImage;
  const sourceNaturalWidth = sourceImage.width || photo.width;
  const sourceNaturalHeight = sourceImage.height || photo.height;
  const sourceWidth = sourceNaturalWidth * crop.w;
  const sourceHeight = sourceNaturalHeight * crop.h;
  const sourceX = sourceNaturalWidth * crop.x;
  const sourceY = sourceNaturalHeight * crop.y;
  const rotated = Math.abs(state.rotation % 180) === 90;
  const baseW = rotated ? sourceHeight : sourceWidth;
  const baseH = rotated ? sourceWidth : sourceHeight;
  // For interactive preview, cap longest edge to PREVIEW_MAX_EDGE so the per-pixel
  // adjustments loop (~30 ops/pixel in applyAdjustments) stays under a few ms.
  // Export forces state.fullResolution = true so output is unchanged.
  let scale = 1;
  if (!state.fullResolution) {
    const maxEdge = Math.max(baseW, baseH);
    if (maxEdge > PREVIEW_MAX_EDGE) scale = PREVIEW_MAX_EDGE / maxEdge;
  }
  targetCanvas.width = Math.max(1, Math.round(baseW * scale));
  targetCanvas.height = Math.max(1, Math.round(baseH * scale));
  targetCtx.save();
  targetCtx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
  targetCtx.translate(targetCanvas.width / 2, targetCanvas.height / 2);
  targetCtx.rotate(((state.rotation + state.adjustments.straighten) * Math.PI) / 180);
  const drawW = sourceWidth * scale;
  const drawH = sourceHeight * scale;
  targetCtx.drawImage(
    sourceImage,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    -drawW / 2,
    -drawH / 2,
    drawW,
    drawH
  );
  targetCtx.restore();
}

function render() {
  const photo = activePhoto();
  $("emptyState").style.display = photo ? "none" : "block";
  $("cropOverlay").style.display = state.crop && photo ? "block" : "none";

  if (!photo) {
    clearCanvas();
    return;
  }

  persistPhotoEdit();
  renderBase(beforeCanvas, beforeCtx, photo);
  renderBase(canvas, ctx, photo);
  applyAdjustments();
  applyLocalMarksAdjustments();
  drawWatermark(ctx, canvas);
  drawMarks(ctx, canvas, photo.marks || []);
  drawHistogram();
  updateMetadata();
  fitCanvasToViewer();
  drawAnnotationOverlay();

  $("statusText").textContent = `${photo.name} / ${photo.width}x${photo.height}`;
  beforeCanvas.style.display = state.showBefore || state.split ? "block" : "none";
  $("splitHandle").style.display = state.split ? "block" : "none";
  beforeCanvas.style.clipPath = state.split ? "inset(0 50% 0 0)" : "none";
}

function fitCanvasToViewer() {
  const viewer = $("viewer");
  const numericZoom = state.zoom === "fit" ? null : Number(state.zoom);
  const maxWidth = Math.max(120, viewer.clientWidth - 44);
  const maxHeight = Math.max(120, viewer.clientHeight - 44);
  const imageRatio = canvas.width / canvas.height;
  const boxRatio = maxWidth / maxHeight;
  let width;
  let height;
  if (numericZoom) {
    width = canvas.width * (numericZoom / 100);
    height = canvas.height * (numericZoom / 100);
  } else if (boxRatio > imageRatio) {
    height = maxHeight;
    width = height * imageRatio;
  } else {
    width = maxWidth;
    height = width / imageRatio;
  }
  $("viewer").classList.toggle("zoomed", Boolean(numericZoom));
  $("zoomLabel").textContent = numericZoom ? `${numericZoom}%` : "Fit";
  $("zoomSelect").value = numericZoom ? String(numericZoom) : "fit";
  [canvas, beforeCanvas].forEach((item) => {
    item.style.width = `${Math.round(width)}px`;
    item.style.height = `${Math.round(height)}px`;
  });
  annotationCanvas.width = canvas.width;
  annotationCanvas.height = canvas.height;
  const stage = $("canvasStage");
  stage.style.width = `${Math.round(width)}px`;
  stage.style.height = `${Math.round(height)}px`;
  annotationCanvas.style.width = "100%";
  annotationCanvas.style.height = "100%";
  annotationCanvas.style.display = state.drawingMark ? "block" : "none";
  applyViewerTransform();
}

function setZoom(value) {
  state.zoom = value;
  resetPan();
  fitCanvasToViewer();
}

function setZoomPercent(percent) {
  const next = Math.max(10, Math.min(400, Math.round(percent)));
  state.zoom = next === 100 ? "100" : String(next);
  fitCanvasToViewer();
}

function stepZoom(direction) {
  const stops = [10,20,30,40,50,60,70,80,90,100,125,150,200];
  if (state.zoom === "fit") {
    setZoom(direction > 0 ? 100 : 90);
    return;
  }
  const current = Number(state.zoom);
  const index = Math.max(0, stops.findIndex((stop) => stop >= current));
  const next = stops[Math.max(0, Math.min(stops.length - 1, index + direction))];
  setZoom(String(next));
}

function toggleLoupe() {
  state.loupe = !state.loupe;
  state.zoom = "fit";
  document.querySelector(".app").classList.toggle("loupe-mode", state.loupe);
  $("loupeBtn").textContent = state.loupe ? "Panels" : "Detail";
  setTimeout(() => {
    render();
    fitCanvasToViewer();
  }, 50);
}

function clearCanvas() {
  [canvas, beforeCanvas, annotationCanvas].forEach((item) => {
    const itemCtx = item.getContext("2d");
    item.width = 1;
    item.height = 1;
    itemCtx.clearRect(0, 0, 1, 1);
  });
  histCtx.clearRect(0, 0, histogram.width, histogram.height);
}

function applyAdjustments() {
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const a = state.adjustments;
  const exposure = Math.pow(2, a.exposure);
  const contrast = (259 * (a.contrast + 255)) / (255 * (259 - a.contrast));
  const sat = 1 + a.saturation / 100;
  const vib = a.vibrance / 120;
  const tempR = a.temperature * 0.55;
  const tempB = -a.temperature * 0.55;
  const tintG = -a.tint * 0.35;
  const tintR = a.tint * 0.18;
  const clarity = a.clarity / 100;
  const texture = (a.texture || 0) / 100;
  const dehaze = (a.dehaze || 0) / 100;

  for (let i = 0; i < data.length; i += 4) {
    const x = ((i / 4) % canvas.width) / canvas.width;
    const y = Math.floor(i / 4 / canvas.width) / canvas.height;
    const maskAmount = maskStrength(x, y);
    if (maskAmount === 0) continue;

    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    r = r * exposure + tempR + tintR;
    g = g * exposure + tintG;
    b = b * exposure + tempB;

    r = contrast * (r - 128) + 128;
    g = contrast * (g - 128) + 128;
    b = contrast * (b - 128) + 128;

    const lum = clamp(0.2126 * r + 0.7152 * g + 0.0722 * b);
    const shadowMask = 1 - smoothstep(34, 142, lum);
    const midMask = smoothstep(52, 128, lum) * (1 - smoothstep(150, 222, lum));
    const highlightMask = smoothstep(118, 232, lum);
    const blackMask = 1 - smoothstep(0, 82, lum);
    const whiteMask = smoothstep(176, 255, lum);
    const toneLift =
      (a.shadows * 0.46 * shadowMask) -
      (a.highlights * 0.48 * highlightMask) -
      (a.blacks * 0.38 * blackMask) +
      (a.whites * 0.34 * whiteMask);
    r += toneLift;
    g += toneLift;
    b += toneLift;

    let avg = (r + g + b) / 3;
    const colorfulness = Math.min(1, (Math.abs(r - avg) + Math.abs(g - avg) + Math.abs(b - avg)) / 255);
    const lowSatBoost = 1 + vib * (1 - colorfulness) * (0.65 + midMask * 0.35);
    r = avg + (r - avg) * sat * lowSatBoost;
    g = avg + (g - avg) * sat * lowSatBoost;
    b = avg + (b - avg) * sat * lowSatBoost;

    avg = (r + g + b) / 3;
    // Clarity: mid-frequency contrast (midtones)
    const clarityMix = 1 + clarity * (0.20 + midMask * 0.22);
    r = avg + (r - avg) * clarityMix;
    g = avg + (g - avg) * clarityMix;
    b = avg + (b - avg) * clarityMix;
    // Texture: fine-detail contrast (broader midtone region, subtler than clarity)
    if (texture) {
      const texMix = 1 + texture * 0.14;
      const ta = (r + g + b) / 3;
      r = ta + (r - ta) * texMix;
      g = ta + (g - ta) * texMix;
      b = ta + (b - ta) * texMix;
    }
    // Dehaze: reduce atmospheric haze by boosting contrast + saturation in low-saturation areas
    if (dehaze) {
      const dl = clamp(0.2126 * r + 0.7152 * g + 0.0722 * b);
      const dHazeMask = dehaze > 0 ? 1 - smoothstep(0, 200, dl) : smoothstep(80, 255, dl);
      const dehazeStr = Math.abs(dehaze) * 0.6 * dHazeMask;
      const da = (r + g + b) / 3;
      r = da + (r - da) * (1 + dehazeStr);
      g = da + (g - da) * (1 + dehazeStr);
      b = da + (b - da) * (1 + dehazeStr);
      r = contrast * (r - 128) * (1 + Math.abs(dehaze) * 0.003) + 128;
      g = contrast * (g - 128) * (1 + Math.abs(dehaze) * 0.003) + 128;
      b = contrast * (b - 128) * (1 + Math.abs(dehaze) * 0.003) + 128;
    }

    let [h, hslS, hslL] = rgbToHsl(clamp(r), clamp(g), clamp(b));
    const band = colorBand(h);
    h += a[`${band}Hue`] || 0;
    hslS = clamp(hslS * (1 + (a[`${band}Sat`] || 0) / 120), 0, 1);
    // HSL Luminance: brighten/darken specific color ranges
    if (a[`${band}Lum`]) hslL = clamp(hslL + (a[`${band}Lum`] || 0) / 300, 0, 1);
    [r, g, b] = hslToRgb(h, hslS, hslL);

    const gradeWarm =
      a.shadowTone * shadowMask +
      a.midTone * midMask +
      a.highlightTone * highlightMask;
    r += gradeWarm > 0 ? gradeWarm * 0.24 : gradeWarm * 0.05;
    g += Math.abs(gradeWarm) * 0.025 * midMask;
    b += gradeWarm < 0 ? Math.abs(gradeWarm) * 0.24 : -gradeWarm * 0.05;

    if (state.toneCurveLUT) {
      const lut = state.toneCurveLUT;
      r = lut[clamp(r) | 0];
      g = lut[clamp(g) | 0];
      b = lut[clamp(b) | 0];
    }

    const mixedR = lerp(data[i], clamp(r), maskAmount);
    const mixedG = lerp(data[i + 1], clamp(g), maskAmount);
    const mixedB = lerp(data[i + 2], clamp(b), maskAmount);
    data[i] = mixedR;
    data[i + 1] = mixedG;
    data[i + 2] = mixedB;
  }

  ctx.putImageData(imageData, 0, 0);
  if (a.noiseReduction > 0 || a.faceRetouch > 0 || a.bgBlur > 0) applySoftening(a.noiseReduction, a.faceRetouch, a.bgBlur);
  if (a.vignette !== 0) drawVignette(a.vignette);
  if (a.grain > 0) drawGrain(a.grain);
  if (a.sharpen > 0) applySharpen(a.sharpen);
}

function applyLocalMarksAdjustments() {
  const photo = activePhoto();
  if (!photo?.marks?.length) return;
  const circles = photo.marks.filter(m => m.type === "circle" &&
    (m.exposure || m.contrast || m.highlights || m.shadows || m.whites || m.blacks ||
     m.clarity || m.saturation || m.temperature || m.tint));
  if (!circles.length) return;

  const w = canvas.width, h = canvas.height;
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  for (const mark of circles) {
    const cx = mark.x * w;
    const cy = mark.y * h;
    const rx = Math.abs(mark.x2 - mark.x) * w;
    const ry = Math.abs(mark.y2 - mark.y) * h;
    if (rx < 2 || ry < 2) continue;

    const exp = Math.pow(2, mark.exposure || 0);
    const cVal = mark.contrast || 0;
    const cFactor = (259 * (cVal + 255)) / (255 * (259 - cVal));
    const sat = 1 + (mark.saturation || 0) / 100;
    const tempR = (mark.temperature || 0) * 0.55;
    const tempB = -(mark.temperature || 0) * 0.55;
    const tintG = -(mark.tint || 0) * 0.35;
    const tintR = (mark.tint || 0) * 0.18;
    const shadowAdj = mark.shadows || 0;
    const highlightAdj = mark.highlights || 0;
    const whitesAdj = mark.whites || 0;
    const blacksAdj = mark.blacks || 0;
    const clarityAdj = (mark.clarity || 0) / 100;
    const feather = mark.feather ?? 0.25;
    const invert = mark.invert || false;

    const applyPixel = (px, py, alpha) => {
      if (alpha <= 0) return;
      const i = (py * w + px) * 4;
      let r = data[i], g = data[i + 1], b = data[i + 2];
      r *= exp; g *= exp; b *= exp;
      r = cFactor * (r - 128) + 128;
      g = cFactor * (g - 128) + 128;
      b = cFactor * (b - 128) + 128;
      r += tempR + tintR; g += tintG; b += tempB;
      const avg = (r + g + b) / 3;
      r = avg + (r - avg) * sat;
      g = avg + (g - avg) * sat;
      b = avg + (b - avg) * sat;
      if (shadowAdj || highlightAdj || whitesAdj || blacksAdj) {
        const lum = clamp(0.2126 * r + 0.7152 * g + 0.0722 * b);
        const shadowMask   = 1 - smoothstep(34, 142, lum);
        const highlightMask = smoothstep(118, 232, lum);
        const whiteMask    = smoothstep(176, 255, lum);
        const blackMask    = 1 - smoothstep(0, 82, lum);
        const lift = shadowAdj * 0.46 * shadowMask
                   - highlightAdj * 0.48 * highlightMask
                   + whitesAdj * 0.34 * whiteMask
                   - blacksAdj * 0.38 * blackMask;
        r += lift; g += lift; b += lift;
      }
      if (clarityAdj) {
        const lum2 = clamp(0.2126 * r + 0.7152 * g + 0.0722 * b);
        const midMask = smoothstep(52, 128, lum2) * (1 - smoothstep(150, 222, lum2));
        const mix = 1 + clarityAdj * (0.20 + midMask * 0.22);
        const a2 = (r + g + b) / 3;
        r = a2 + (r - a2) * mix;
        g = a2 + (g - a2) * mix;
        b = a2 + (b - a2) * mix;
      }
      data[i]     = Math.round(lerp(data[i],     clamp(r), alpha));
      data[i + 1] = Math.round(lerp(data[i + 1], clamp(g), alpha));
      data[i + 2] = Math.round(lerp(data[i + 2], clamp(b), alpha));
    };

    if (!invert) {
      // Normal: iterate bounding box only
      const x1 = Math.max(0, Math.floor(cx - rx));
      const y1 = Math.max(0, Math.floor(cy - ry));
      const x2 = Math.min(w - 1, Math.ceil(cx + rx));
      const y2 = Math.min(h - 1, Math.ceil(cy + ry));
      for (let py = y1; py <= y2; py++) {
        for (let px = x1; px <= x2; px++) {
          const dx = (px - cx) / rx, dy = (py - cy) / ry;
          const dist2 = dx * dx + dy * dy;
          if (dist2 > 1) continue;
          const dist = Math.sqrt(dist2);
          const alpha = feather > 0 && dist > (1 - feather) ? (1 - dist) / feather : 1;
          applyPixel(px, py, alpha);
        }
      }
    } else {
      // Invert: apply OUTSIDE the ellipse — iterate full canvas
      for (let py = 0; py < h; py++) {
        for (let px = 0; px < w; px++) {
          const dx = (px - cx) / rx, dy = (py - cy) / ry;
          const dist2 = dx * dx + dy * dy;
          if (dist2 <= 0) continue;
          const dist = Math.sqrt(dist2);
          let alpha;
          if (dist >= 1) {
            alpha = 1;
          } else if (feather > 0 && dist > (1 - feather)) {
            alpha = (dist - (1 - feather)) / feather;
          } else {
            continue; // inside ellipse core, skip
          }
          applyPixel(px, py, alpha);
        }
      }
    }
  }
  ctx.putImageData(imageData, 0, 0);
}

function computeToneCurveLUT(points) {
  const sorted = [...points].sort((a, b) => a.x - b.x);
  if (sorted[0].x > 0) sorted.unshift({ x: 0, y: sorted[0].y });
  if (sorted[sorted.length - 1].x < 255) sorted.push({ x: 255, y: sorted[sorted.length - 1].y });
  const n = sorted.length;
  const lut = new Uint8Array(256);
  for (let v = 0; v <= 255; v++) {
    let seg = n - 2;
    for (let i = 0; i < n - 1; i++) { if (v <= sorted[i + 1].x) { seg = i; break; } }
    const p0 = sorted[Math.max(0, seg - 1)];
    const p1 = sorted[seg];
    const p2 = sorted[seg + 1];
    const p3 = sorted[Math.min(n - 1, seg + 2)];
    if (p2.x === p1.x) { lut[v] = Math.max(0, Math.min(255, Math.round(p1.y))); continue; }
    const t = (v - p1.x) / (p2.x - p1.x);
    const t2 = t * t, t3 = t2 * t;
    const dx12 = Math.max(1, p2.x - p0.x), dx23 = Math.max(1, p3.x - p1.x);
    const m1 = ((p2.y - p0.y) / dx12) * (p2.x - p1.x);
    const m2 = ((p3.y - p1.y) / dx23) * (p2.x - p1.x);
    const y = p1.y * (2 * t3 - 3 * t2 + 1) + m1 * (t3 - 2 * t2 + t) + p2.y * (-2 * t3 + 3 * t2) + m2 * (t3 - t2);
    lut[v] = Math.max(0, Math.min(255, Math.round(y)));
  }
  return lut;
}

function updateToneCurveLUT() {
  const pts = state.toneCurvePoints;
  const isLinear = pts.length <= 2 && pts.every((p) => Math.abs(p.x - p.y) < 2);
  state.toneCurveLUT = isLinear ? null : computeToneCurveLUT(pts);
}

function resetToneCurve() {
  pushHistory();
  state.toneCurvePoints = [{ x: 0, y: 0 }, { x: 128, y: 128 }, { x: 255, y: 255 }];
  state.toneCurveLUT = null;
  drawToneCurveCanvas();
  render();
}

function drawToneCurveCanvas() {
  const cvs = $("toneCurveCanvas");
  if (!cvs) return;
  const tc = cvs.getContext("2d");
  const w = cvs.width, h = cvs.height;
  tc.fillStyle = "#0f1115";
  tc.fillRect(0, 0, w, h);
  tc.strokeStyle = "rgba(255,255,255,0.08)";
  tc.lineWidth = 1;
  tc.setLineDash([3, 3]);
  for (let i = 1; i < 4; i++) {
    tc.beginPath(); tc.moveTo(w * i / 4, 0); tc.lineTo(w * i / 4, h); tc.stroke();
    tc.beginPath(); tc.moveTo(0, h * i / 4); tc.lineTo(w, h * i / 4); tc.stroke();
  }
  tc.setLineDash([]);
  tc.strokeStyle = "rgba(255,255,255,0.12)";
  tc.lineWidth = 1;
  tc.beginPath(); tc.moveTo(0, h); tc.lineTo(w, 0); tc.stroke();
  if (state.toneCurvePoints.length >= 2) {
    const lut = computeToneCurveLUT(state.toneCurvePoints);
    tc.strokeStyle = "#54b7ff";
    tc.lineWidth = 2;
    tc.beginPath();
    for (let v = 0; v <= 255; v++) {
      const cx = (v / 255) * w, cy = (1 - lut[v] / 255) * h;
      if (v === 0) tc.moveTo(cx, cy); else tc.lineTo(cx, cy);
    }
    tc.stroke();
  }
  state.toneCurvePoints.forEach((pt) => {
    const cx = (pt.x / 255) * w, cy = (1 - pt.y / 255) * h;
    tc.beginPath(); tc.arc(cx, cy, 5.5, 0, Math.PI * 2);
    tc.fillStyle = "#54b7ff"; tc.fill();
    tc.strokeStyle = "#fff"; tc.lineWidth = 1.5; tc.stroke();
  });
}

function bindToneCurveCanvas() {
  const cvs = $("toneCurveCanvas");
  if (!cvs) return;
  let draggingIdx = null;

  function normFromEvent(event) {
    const rect = cvs.getBoundingClientRect();
    return {
      vx: Math.round(clamp((event.clientX - rect.left) / rect.width * 255, 0, 255)),
      vy: Math.round(clamp((1 - (event.clientY - rect.top) / rect.height) * 255, 0, 255)),
    };
  }

  function nearestIdx(vx, vy) {
    const rect = cvs.getBoundingClientRect();
    const sx = rect.width / 255, sy = rect.height / 255;
    let best = -1, bestDist = 15;
    state.toneCurvePoints.forEach((p, i) => {
      const dist = Math.sqrt(((p.x - vx) * sx) ** 2 + ((p.y - vy) * sy) ** 2);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    return best;
  }

  cvs.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    cvs.setPointerCapture(event.pointerId);
    const { vx, vy } = normFromEvent(event);
    const idx = nearestIdx(vx, vy);
    if (idx !== -1) {
      draggingIdx = idx;
    } else {
      pushHistory();
      state.toneCurvePoints.push({ x: vx, y: vy });
      state.toneCurvePoints.sort((a, b) => a.x - b.x);
      draggingIdx = state.toneCurvePoints.findIndex((p) => p.x === vx && p.y === vy);
      updateToneCurveLUT();
      drawToneCurveCanvas();
      scheduleRender();
    }
  });

  cvs.addEventListener("pointermove", (event) => {
    if (draggingIdx === null) return;
    const { vx, vy } = normFromEvent(event);
    const prev = state.toneCurvePoints[draggingIdx - 1];
    const next = state.toneCurvePoints[draggingIdx + 1];
    const minX = prev ? prev.x + 1 : 0;
    const maxX = next ? next.x - 1 : 255;
    state.toneCurvePoints[draggingIdx].x = Math.max(minX, Math.min(maxX, vx));
    state.toneCurvePoints[draggingIdx].y = vy;
    updateToneCurveLUT();
    drawToneCurveCanvas();
    scheduleRender();
  });

  cvs.addEventListener("pointerup", () => { draggingIdx = null; });
  cvs.addEventListener("pointercancel", () => { draggingIdx = null; });

  cvs.addEventListener("dblclick", (event) => {
    const { vx, vy } = normFromEvent(event);
    const idx = nearestIdx(vx, vy);
    if (idx > 0 && idx < state.toneCurvePoints.length - 1) {
      pushHistory();
      state.toneCurvePoints.splice(idx, 1);
      updateToneCurveLUT();
      drawToneCurveCanvas();
      scheduleRender();
    }
  });

  $("resetToneCurveBtn")?.addEventListener("click", resetToneCurve);
  drawToneCurveCanvas();
}

function applySoftening(noiseAmount, retouchAmount, bgAmount) {
  const strength = Math.max(noiseAmount, retouchAmount, bgAmount);
  if (strength < 4) return;
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const source = new Uint8ClampedArray(imageData.data);
  const data = imageData.data;
  const w = canvas.width;
  const h = canvas.height;
  const blur = Math.min(0.85, strength / 140);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const subject = subjectEstimate(x / w, y / h);
      const amount = Math.max(noiseAmount / 100, (bgAmount / 100) * (1 - subject), (retouchAmount / 100) * subject) * blur;
      if (amount <= 0) continue;
      const i = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) {
        const avg = (
          source[i + c] + source[i - 4 + c] + source[i + 4 + c] +
          source[i - w * 4 + c] + source[i + w * 4 + c]
        ) / 5;
        data[i + c] = lerp(source[i + c], avg, amount);
      }
    }
  }
  ctx.putImageData(imageData, 0, 0);
}

function maskStrength(x, y) {
  if (state.mask === "none") return 1;
  if (state.mask === "sky") return y < 0.42 ? 1 : Math.max(0, 1 - (y - 0.42) * 5);
  const dx = (x - 0.5) / 0.28;
  const dy = (y - 0.52) / 0.34;
  const subject = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
  if (state.mask === "subject") return subject;
  if (state.mask === "background") return 1 - subject;
  return 1;
}

function subjectEstimate(x, y) {
  const dx = (x - 0.5) / 0.28;
  const dy = (y - 0.52) / 0.34;
  return Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
}

function drawVignette(amount) {
  const gradient = ctx.createRadialGradient(
    canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) * 0.18,
    canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) * 0.72
  );
  if (amount < 0) {
    gradient.addColorStop(0, "rgba(0,0,0,0)");
    gradient.addColorStop(1, `rgba(0,0,0,${Math.abs(amount) / 120})`);
  } else {
    gradient.addColorStop(0, "rgba(255,255,255,0)");
    gradient.addColorStop(1, `rgba(255,255,255,${amount / 180})`);
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawGrain(amount) {
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * amount * 0.9;
    data[i] = clamp(data[i] + noise);
    data[i + 1] = clamp(data[i + 1] + noise);
    data[i + 2] = clamp(data[i + 2] + noise);
  }
  ctx.putImageData(imageData, 0, 0);
}

function applySharpen(amount) {
  if (amount < 5) return;
  const alpha = amount / 100;
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const source = new Uint8ClampedArray(imageData.data);
  const data = imageData.data;
  const w = canvas.width;
  const h = canvas.height;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) {
        const value = source[i + c] * (1 + 4 * alpha)
          - source[i - 4 + c] * alpha
          - source[i + 4 + c] * alpha
          - source[i - w * 4 + c] * alpha
          - source[i + w * 4 + c] * alpha;
        data[i + c] = clamp(value);
      }
    }
  }
  ctx.putImageData(imageData, 0, 0);
}

function drawWatermark(targetCtx, targetCanvas) {
  const text = $("watermarkText").value.trim();
  if (!text && !state.logoImage) return;

  const size = Math.max(14, targetCanvas.width * (state.adjustments.watermarkSize / 100));
  const logoSize = Math.max(20, targetCanvas.width * (state.adjustments.logoSize / 100));
  const margin = targetCanvas.width * (state.adjustments.watermarkMargin / 100);
  const opacity = state.adjustments.watermarkOpacity / 100;
  const position = $("watermarkPosition").value;
  targetCtx.save();
  targetCtx.globalAlpha = opacity;
  const fontFamily = ($("watermarkFont") && $("watermarkFont").value) || "'Dancing Script', cursive";
  targetCtx.font = `${size}px ${fontFamily}`;
  targetCtx.fillStyle = "rgba(255,255,255,0.95)";
  targetCtx.shadowColor = "rgba(0,0,0,0.75)";
  targetCtx.shadowBlur = size * 0.18;
  const metrics = targetCtx.measureText(text);
  let x = margin;
  let y = margin + size;

  if (position.includes("right")) x = targetCanvas.width - metrics.width - margin;
  if (position.includes("bottom")) y = targetCanvas.height - margin;
  if (position === "strip") {
    const stripHeight = size * 2.3;
    targetCtx.globalAlpha = 1;
    targetCtx.shadowBlur = 0;
    targetCtx.fillStyle = "rgba(10,11,14,0.92)";
    targetCtx.fillRect(0, targetCanvas.height - stripHeight, targetCanvas.width, stripHeight);
    targetCtx.globalAlpha = opacity;
    targetCtx.fillStyle = "rgba(255,255,255,0.95)";
    x = targetCanvas.width - metrics.width - margin;
    y = targetCanvas.height - stripHeight / 2 + size / 3;
  }
  if (state.logoImage) {
    const logoOpacity = state.adjustments.logoOpacity / 100;
    const logoX = position.includes("right") ? targetCanvas.width - logoSize - margin : margin;
    const logoY = position.includes("bottom") || position === "strip" ? targetCanvas.height - logoSize - margin : margin;
    targetCtx.globalAlpha = logoOpacity;
    targetCtx.drawImage(state.logoImage, logoX, logoY, logoSize, logoSize);
  }
  if (text) {
    targetCtx.globalAlpha = opacity;
    targetCtx.fillText(text, x, y);
  }
  targetCtx.restore();
}

function drawArrowHead(targetCtx, x1, y1, x2, y2, size) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  targetCtx.beginPath();
  targetCtx.moveTo(x2, y2);
  targetCtx.lineTo(x2 - size * Math.cos(angle - Math.PI / 6), y2 - size * Math.sin(angle - Math.PI / 6));
  targetCtx.lineTo(x2 - size * Math.cos(angle + Math.PI / 6), y2 - size * Math.sin(angle + Math.PI / 6));
  targetCtx.closePath();
  targetCtx.fill();
}

function drawHandleDot(targetCtx, x, y, r) {
  targetCtx.beginPath();
  targetCtx.arc(x, y, r, 0, Math.PI * 2);
  targetCtx.fillStyle = "#fff";
  targetCtx.fill();
  targetCtx.strokeStyle = "#333";
  targetCtx.lineWidth = 1.5;
  targetCtx.stroke();
}

function drawMarks(targetCtx, targetCanvas, marks) {
  if (!marks || marks.length === 0) return;
  targetCtx.save();
  targetCtx.lineCap = "round";
  targetCtx.lineJoin = "round";
  marks.forEach((mark, idx) => {
    const isSelected = targetCtx === ctx && state.selectedMarkIdx === idx;
    const lw = Math.max(3, targetCanvas.width * 0.003);
    if (mark.type === "circle") {
      const x = mark.x * targetCanvas.width;
      const y = mark.y * targetCanvas.height;
      const rx = Math.abs((mark.x2 - mark.x) * targetCanvas.width);
      const ry = Math.abs((mark.y2 - mark.y) * targetCanvas.height);
      targetCtx.lineWidth = isSelected ? Math.max(2.5, lw) : lw;
      targetCtx.strokeStyle = isSelected ? "rgba(255,255,255,0.9)" : "rgba(255,223,77,0.85)";
      targetCtx.setLineDash(isSelected ? [10, 7] : []);
      targetCtx.beginPath();
      targetCtx.ellipse(x, y, Math.max(8, rx), Math.max(8, ry), 0, 0, Math.PI * 2);
      targetCtx.stroke();
      targetCtx.setLineDash([]);
      if (isSelected) {
        const hr = Math.max(6, targetCanvas.width * 0.008);
        drawHandleDot(targetCtx, x, y, hr);          // center
        drawHandleDot(targetCtx, x, y - ry, hr);     // top
        drawHandleDot(targetCtx, x, y + ry, hr);     // bottom
        drawHandleDot(targetCtx, x - rx, y, hr);     // left
        drawHandleDot(targetCtx, x + rx, y, hr);     // right
      }
    }
    if (mark.type === "arrow") {
      targetCtx.lineWidth = lw;
      targetCtx.strokeStyle = "#ffdf4d";
      targetCtx.fillStyle = "#ffdf4d";
      const x1 = mark.x * targetCanvas.width;
      const y1 = mark.y * targetCanvas.height;
      const x2 = mark.x2 * targetCanvas.width;
      const y2 = mark.y2 * targetCanvas.height;
      targetCtx.beginPath();
      targetCtx.moveTo(x1, y1);
      targetCtx.lineTo(x2, y2);
      targetCtx.stroke();
      drawArrowHead(targetCtx, x1, y1, x2, y2, Math.max(16, targetCanvas.width * 0.014));
    }
  });
  targetCtx.restore();
}

function drawAnnotationOverlay() {
  annotationCanvas.style.display = state.drawingMark ? "block" : "none";
  annotationCtx.clearRect(0, 0, annotationCanvas.width, annotationCanvas.height);
  if (!state.drawingMark) return;
  drawMarks(annotationCtx, annotationCanvas, [state.drawingMark]);
}

function drawHistogram() {
  const bins = new Array(256).fill(0);
  const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  for (let i = 0; i < sample.length; i += 16) {
    const lum = Math.round(0.299 * sample[i] + 0.587 * sample[i + 1] + 0.114 * sample[i + 2]);
    bins[lum]++;
  }
  const max = Math.max(...bins);
  histCtx.clearRect(0, 0, histogram.width, histogram.height);
  histCtx.fillStyle = "#0f1115";
  histCtx.fillRect(0, 0, histogram.width, histogram.height);
  histCtx.fillStyle = "rgba(84,183,255,0.75)";
  bins.forEach((count, index) => {
    const h = (count / max) * (histogram.height - 10);
    histCtx.fillRect((index / 256) * histogram.width, histogram.height - h, histogram.width / 256 + 1, h);
  });
}

function percentileFromHistogram(bins, percentile) {
  const total = bins.reduce((sum, count) => sum + count, 0) || 1;
  const target = total * percentile;
  let running = 0;
  for (let i = 0; i < bins.length; i++) {
    running += bins[i];
    if (running >= target) return i;
  }
  return bins.length - 1;
}

function autoEnhance() {
  const photo = activePhoto();
  if (!photo) return;
  pushHistory();
  renderBase(canvas, ctx, photo);

  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const pixelCount = (canvas.width * canvas.height) | 0;

  // Adaptive step: target ~60 k samples for speed + accuracy
  const step = Math.max(1, Math.floor(pixelCount / 60000)) * 4;

  const lumBins = new Uint32Array(256);
  const rBins   = new Uint32Array(256);
  const gBins   = new Uint32Array(256);
  const bBins   = new Uint32Array(256);
  const satBins = new Uint32Array(256);

  let sumR = 0, sumG = 0, sumB = 0, sumLum = 0, sumSat = 0;
  let clipHi = 0, clipLo = 0, skinPx = 0, n = 0;

  for (let i = 0; i < data.length; i += step) {
    const r = data[i], g = data[i + 1], b = data[i + 2];

    // Rec.709 perceptual luminance
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) | 0;

    // HSV saturation (0-255)
    const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
    const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
    const satV = maxC === 0 ? 0 : (((maxC - minC) / maxC) * 255) | 0;

    lumBins[lum]++;
    rBins[r]++;
    gBins[g]++;
    bBins[b]++;
    satBins[satV]++;

    sumR += r; sumG += g; sumB += b;
    sumLum += lum; sumSat += satV;
    if (lum >= 250) clipHi++;
    if (lum <= 4)   clipLo++;
    // Skin detection: R > G > B, warm hue, low-medium saturation
    if (r > 100 && r > g && g > b && r - g < 55 && satV < 130) skinPx++;
    n++;
  }

  const p = (bins, q) => percentileFromHistogram(bins, q);

  // Luminance percentiles
  const lP1  = p(lumBins, 0.01), lP2  = p(lumBins, 0.02);
  const lP10 = p(lumBins, 0.10), lP25 = p(lumBins, 0.25);
  const lP50 = p(lumBins, 0.50), lP75 = p(lumBins, 0.75);
  const lP90 = p(lumBins, 0.90), lP95 = p(lumBins, 0.95);
  const lP98 = p(lumBins, 0.98), lP99 = p(lumBins, 0.99);

  // Per-channel 95th for white-patch white balance
  const rP95 = p(rBins, 0.95), gP95 = p(gBins, 0.95), bP95 = p(bBins, 0.95);

  const avgLum = sumLum / n, avgSat = sumSat / n;
  const avgR = sumR / n, avgG = sumG / n, avgB = sumB / n;

  const hiClip   = clipHi / n;   // fraction of blown pixels
  const loClip   = clipLo / n;   // fraction of crushed pixels
  const skinRatio = skinPx / n;  // portrait / skin detection

  const dynRange = lP98 - lP2;   // tonal spread

  // EXPOSURE
  // Move blended median+mean toward perceptual midpoint (~118).
  // High-key and low-key scenes get gentler correction.
  const midBlend = lP50 * 0.55 + avgLum * 0.45;
  let exposure   = (118 - midBlend) / 210;
  if (lP50 > 155 && avgLum > 148) exposure = Math.max(exposure, -0.12); // high-key
  if (lP50 < 75  && avgLum < 80)  exposure = Math.min(exposure,  0.40); // low-key
  exposure = Math.round(clamp(exposure, -0.55, 0.70) * 100) / 100;

  // CONTRAST
  // Expand compressed tonal range; back off for skin-heavy portraits.
  let contrast = clamp((155 - dynRange) * 0.20, -12, 28);
  if (skinRatio > 0.30) contrast = Math.min(contrast, 10);
  contrast = Math.round(contrast);

  // HIGHLIGHTS
  // Recover blown highlights; Lightroom defaults to moderate pull-back.
  const hiPress   = Math.max(0, (lP95 - 200) / 55);   // 0 to 1 as p95 crosses 200 to 255
  const hiClipPrs = Math.min(1, hiClip * 50);          // 0 if <2%, 1 if >4%
  let highlights  = clamp(-(hiPress * 52 + hiClipPrs * 28), -65, -4);
  if (skinRatio > 0.20 && lP90 > 195) highlights = Math.max(highlights, -28);
  highlights = Math.round(highlights);

  // SHADOWS
  // Lift crushed shadows while preserving low-key intentionality.
  const loPress   = Math.max(0, (58 - lP10) / 58);    // 0 to 1 as p10 drops below 58
  const loClipPrs = Math.min(1, loClip * 120);
  let shadows     = clamp(loPress * 42 + loClipPrs * 22, 4, 50);
  if (lP25 < 28 && lP50 < 85) shadows = Math.min(shadows, 26);  // moody low-key
  shadows = Math.round(shadows);

  // WHITES
  // Push p99 toward 245; protect already-clipped whites.
  let whites = clamp((240 - lP99) * 0.32, -20, 24);
  if (hiClip > 0.018) whites = Math.min(whites, -4);
  whites = Math.round(whites);

  // BLACKS
  // Pull p1 toward ~12; protect crushed blacks.
  let blacks = clamp(-(lP1 - 12) * 0.38, -24, 12);
  if (loClip > 0.008) blacks = Math.min(blacks, 2);
  blacks = Math.round(blacks);

  // VIBRANCE
  // Smart boost: inversely scaled to existing saturation.
  // Skin-tone protection reduces aggressive boosts on portraits.
  const satMed = p(satBins, 0.50);
  const satHi  = p(satBins, 0.90);
  let vibrance  = clamp(22 + (85 - satMed) * 0.26, 8, 40);
  if (skinRatio > 0.25) vibrance -= 8;   // portrait: protect skin
  if (satHi > 195)      vibrance -= 10;  // vivid scene: already colorful
  vibrance = Math.round(clamp(vibrance, 6, 38));

  // SATURATION
  // Only nudge globally; vibrance does the heavy lifting.
  const saturation = Math.round(clamp(avgSat > 115 ? -4 : avgSat < 28 ? 4 : 0, -6, 6));

  // WHITE BALANCE (hybrid gray-world + white-patch)
  // Gray world: global channel means should be neutral.
  const gNeutral = (avgR + avgG + avgB) / 3 || 1;
  const gwTemp = (avgB - avgR) / gNeutral;   // negative means warm
  const gwTint = (avgG - (avgR + avgB) / 2) / gNeutral;

  // White patch: near-white region (p95 per channel) as illuminant reference.
  const wpNeutral = (rP95 + gP95 + bP95) / 3 || 1;
  const wpTemp = (bP95 - rP95) / wpNeutral;
  const wpTint = (gP95 - (rP95 + bP95) / 2) / wpNeutral;

  // Blend 60% gray-world (handles mixed light) + 40% white-patch (sharp single source).
  const temperature = Math.round(clamp(-(gwTemp * 0.6 + wpTemp * 0.4) * 50, -30, 30));
  const tint        = Math.round(clamp(-(gwTint * 0.6 + wpTint * 0.4) * 42, -20, 20));

  // CLARITY & SHARPENING
  // Clarity: microcontrast boost, reduced for skin-heavy portraits.
  const clarity = Math.round(clamp(
    (dynRange > 140 ? 10 : 5) - (skinRatio > 0.30 ? 6 : 0), 0, 14
  ));
  const sharpen = Math.round(clamp(
    12 + (dynRange > 150 ? 4 : 0) - (skinRatio > 0.30 ? 4 : 0), 6, 20
  ));

  // APPLY
  state.adjustments = {
    ...state.adjustments,
    exposure, contrast, highlights, shadows,
    whites, blacks, vibrance, saturation,
    temperature, tint, clarity, sharpen,
  };

  const sceneLabel = skinRatio > 0.28
    ? "portrait"
    : dynRange < 90
      ? "low-contrast"
      : avgLum > 148
        ? "high-key"
        : "scene";

  $("aiResult").textContent = `Auto Enhance - ${sceneLabel} detected, ${dynRange < 1 ? "-" : dynRange} tonal range.`;
  state.activePreset = "Auto";
  syncControls();
  renderPresets();
  render();
}

function resetEdit() {
  const photo = activePhoto();
  if (!photo) return;
  pushHistory();
  state.adjustments = { ...defaultAdjustments };
  state.rotation = 0;
  state.activePreset = null;
  delete photo.crop;
  syncControls();
  renderPresets();
  render();
}

function applyCrop() {
  const photo = activePhoto();
  if (!photo) return;
  pushHistory();
  const ratioValue = $("cropRatio").value;
  if (ratioValue === "free") {
    photo.crop = { x: 0.11, y: 0.11, w: 0.78, h: 0.78 };
  } else {
    const targetRatio = Number(ratioValue);
    const imageRatio = photo.width / photo.height;
    let w = 0.78;
    let h = 0.78;
    if (imageRatio > targetRatio) w = h * targetRatio / imageRatio;
    else h = w * imageRatio / targetRatio;
    photo.crop = { x: (1 - w) / 2, y: (1 - h) / 2, w, h };
  }
  state.crop = false;
  render();
}

function copyEdit() {
  const photo = activePhoto();
  if (!photo) return;
  state.clipboardEdit = {
    adjustments: { ...state.adjustments },
    rotation: state.rotation,
    crop: photo.crop ? { ...photo.crop } : null,
    activePreset: state.activePreset,
  };
  $("statusText").textContent = "Edit settings copied";
}

function pasteEdit() {
  const photo = activePhoto();
  if (!photo || !state.clipboardEdit) return;
  pushHistory();
  state.adjustments = { ...defaultAdjustments, ...state.clipboardEdit.adjustments };
  state.rotation = state.clipboardEdit.rotation;
  state.activePreset = state.clipboardEdit.activePreset;
  if (state.clipboardEdit.crop) photo.crop = { ...state.clipboardEdit.crop };
  else delete photo.crop;
  syncControls();
  renderPresets();
  render();
}

function cutLastMark() {
  const marks = activeMarks();
  if (marks.length === 0) return;
  const idx = state.selectedMarkIdx !== null && state.selectedMarkIdx < marks.length
    ? state.selectedMarkIdx : marks.length - 1;
  state.markClipboard = { ...marks[idx] };
  marks.splice(idx, 1);
  state.selectedMarkIdx = null;
  render();
  updateLocalMarkPanel();
}

function pasteMark() {
  const marks = activeMarks();
  if (!state.markClipboard) return;
  const mark = {
    ...state.markClipboard,
    x: clamp(state.markClipboard.x + 0.04, 0.02, 0.98),
    y: clamp(state.markClipboard.y + 0.04, 0.02, 0.98),
    x2: clamp(state.markClipboard.x2 + 0.04, 0.02, 0.98),
    y2: clamp(state.markClipboard.y2 + 0.04, 0.02, 0.98),
  };
  marks.push(mark);
  state.markClipboard = { ...mark };
  state.selectedMarkIdx = marks.length - 1;
  render();
  updateLocalMarkPanel();
}

function clearMarks() {
  const photo = activePhoto();
  if (!photo) return;
  if (!photo.marks) photo.marks = [];
  if (photo.marks.length === 0) return;
  state.markClipboard = { ...photo.marks[photo.marks.length - 1] };
  photo.marks = [];
  state.selectedMarkIdx = null;
  render();
  updateLocalMarkPanel();
}

const LOCAL_MARK_SLIDERS = [
  ["exposure",    "Exposure",    -2,   2,   0.05],
  ["contrast",    "Contrast",   -100, 100,  1],
  ["highlights",  "Highlights", -100, 100,  1],
  ["shadows",     "Shadows",    -100, 100,  1],
  ["whites",      "Whites",     -100, 100,  1],
  ["blacks",      "Blacks",     -100, 100,  1],
  ["clarity",     "Clarity",    -100, 100,  1],
  ["saturation",  "Saturation", -100, 100,  1],
  ["temperature", "Temperature", -50,  50,  1],
  ["tint",        "Tint",        -50,  50,  1],
];

function buildLocalMarkControls() {
  const container = $("localAdjControls");
  if (!container) return;
  container.innerHTML = LOCAL_MARK_SLIDERS.map(([key, label, min, max, step]) => `
    <div class="control">
      <label for="local_${key}">${label}</label>
      <input id="local_${key}" type="range" min="${min}" max="${max}" step="${step}" value="0" />
      <output id="local_${key}Out">0</output>
    </div>
  `).join("");
  LOCAL_MARK_SLIDERS.forEach(([key, , , , step]) => {
    const input = $(`local_${key}`);
    if (!input) return;
    input.addEventListener("input", () => {
      const marks = activeMarks();
      if (state.selectedMarkIdx === null || !marks[state.selectedMarkIdx]) return;
      const val = step < 1 ? parseFloat(input.value) : parseInt(input.value, 10);
      marks[state.selectedMarkIdx][key] = val;
      $(`local_${key}Out`).textContent = step < 1 ? val.toFixed(2) : val;
      scheduleRender();
    });
  });
  const featherInput = $("localFeather");
  if (featherInput) {
    featherInput.addEventListener("input", () => {
      const marks = activeMarks();
      if (state.selectedMarkIdx === null || !marks[state.selectedMarkIdx]) return;
      marks[state.selectedMarkIdx].feather = parseFloat(featherInput.value);
      $("localFeatherOut").textContent = parseFloat(featherInput.value).toFixed(2);
      scheduleRender();
    });
  }
  const invertInput = $("localInvert");
  if (invertInput) {
    invertInput.addEventListener("change", () => {
      const marks = activeMarks();
      if (state.selectedMarkIdx === null || !marks[state.selectedMarkIdx]) return;
      marks[state.selectedMarkIdx].invert = invertInput.checked;
      scheduleRender();
    });
  }
  const deleteBtn = $("deleteMarkBtn");
  if (deleteBtn) deleteBtn.addEventListener("click", cutLastMark);
}

function updateLocalMarkPanel() {
  const section = $("localAdjSection");
  if (!section) return;
  const marks = activeMarks();
  const mark = state.selectedMarkIdx !== null ? marks[state.selectedMarkIdx] : null;
  const show = Boolean(mark && mark.type === "circle");
  section.style.display = show ? "" : "none";
  if (!show) return;
  LOCAL_MARK_SLIDERS.forEach(([key, , , , step]) => {
    const input = $(`local_${key}`);
    const out = $(`local_${key}Out`);
    if (!input) return;
    const val = mark[key] || 0;
    input.value = val;
    out.textContent = step < 1 ? val.toFixed(2) : val;
  });
  const fi = $("localFeather");
  if (fi) { fi.value = mark.feather ?? 0.25; $("localFeatherOut").textContent = (mark.feather ?? 0.25).toFixed(2); }
  const ii = $("localInvert");
  if (ii) ii.checked = mark.invert || false;
}

function applyPresetToAll() {
  const selectedName = $("presetSelect").value;
  const preset = allPresets().find((item) => item.name === selectedName);
  if (!preset) return;
  state.photos.forEach((photo) => {
    photo.edits = { ...photo.edits };
    Object.keys(defaultAdjustments).forEach((key) => {
      if (key.startsWith("watermark") || key === "presetAmount") return;
      photo.edits[key] = preset.values[key] ?? 0;
    });
    photo.activePreset = preset.name;
  });
  resetEditForPhoto(activePhoto());
  render();
}

function loadLogo(file) {
  if (!file) return;
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    state.logoImage = image;
    render();
  };
  image.src = url;
}

function suggestPreset() {
  const photo = activePhoto();
  if (!photo) return;
  renderBase(canvas, ctx, photo);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  let warm = 0, bright = 0;
  for (let i = 0; i < data.length; i += 80) {
    warm += data[i] - data[i + 2];
    bright += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  }
  const samples = data.length / 80;
  warm /= samples;
  bright /= samples;
  const preset = bright < 92 ? "Night Street" : warm < -12 ? "Cold Urban" : bright > 168 ? "Wedding Soft" : "Cinematic";
  $("aiResult").textContent = `Suggested preset: ${preset}`;
  applyPreset(allPresets().find((item) => item.name === preset));
}

function autoCrop() {
  const photo = activePhoto();
  if (!photo) return;
  pushHistory();
  photo.crop = { x: 0.06, y: 0.04, w: 0.88, h: 0.9 };
  $("aiResult").textContent = "Auto crop applied.";
  render();
}

function backgroundBlur() {
  pushHistory();
  state.adjustments.bgBlur = 55;
  syncControls();
  $("aiResult").textContent = "Background blur applied with local subject estimate.";
  render();
}

function faceRetouch() {
  pushHistory();
  state.adjustments.faceRetouch = 36;
  state.adjustments.clarity = Math.min(state.adjustments.clarity, -8);
  syncControls();
  $("aiResult").textContent = "Portrait retouch applied.";
  render();
}

function upscalePreview() {
  const photo = activePhoto();
  if (!photo) return;
  $("exportWidth").value = canvas.width * 2;
  $("exportHeight").value = canvas.height * 2;
  $("aiResult").textContent = "2x export size prepared. Export will resize the result.";
}

async function runOpenAiEdit() {
  const photo = activePhoto();
  const prompt = $("aiPrompt").value.trim();
  const apiKey = $("apiKeyInput").value.replace(/\s+/g, "");
  const button = $("aiEditBtn");
  if (!photo || !prompt) {
    $("aiResult").textContent = "Import a photo and write an AI prompt first.";
    return;
  }
  if (!apiKey) {
    $("aiResult").textContent = "Paste your OpenAI API key first.";
    return;
  }
  saveApiKey(apiKey);
  $("aiResult").textContent = "Sending image to AI edit...";
  button.disabled = true;
  button.textContent = "Working...";
  render();
  const imageData = canvas.toDataURL("image/png");
  try {
    const result = await window.darkroomAI.edit({ image: imageData, prompt, apiKey });
    addGeneratedPhoto(result.image, `${photo.name.replace(/\.[^.]+$/, "")}-ai-edit.jpg`);
    $("aiResult").textContent = "AI edit finished. New version added to filmstrip. If it changes the scene, undo and retry with a conservative portrait prompt.";
  } catch (error) {
    $("aiResult").textContent = `AI error: ${error.message}`;
  } finally {
    button.disabled = false;
    button.textContent = "AI Edit";
  }
}

async function testOpenAiKey() {
  const apiKey = $("apiKeyInput").value.replace(/\s+/g, "");
  if (!apiKey) {
    $("aiResult").textContent = "Paste your OpenAI API key first.";
    return;
  }
  saveApiKey(apiKey);
  $("aiResult").textContent = "Testing OpenAI key...";
  try {
    const result = await window.darkroomAI.testKey({ apiKey });
    $("aiResult").textContent = `AI key works. Models visible: ${result.models}`;
  } catch (error) {
    $("aiResult").textContent = `AI test error: ${error.message}`;
  }
}

function saveApiKey(apiKey) {
  sessionStorage.setItem("darkroom-openai-key", apiKey);
  if ($("rememberKeyInput")?.checked) {
    localStorage.setItem("darkroom-openai-key", apiKey);
  } else {
    localStorage.removeItem("darkroom-openai-key");
  }
}

function loadApiKey() {
  const remembered = localStorage.getItem("darkroom-openai-key") || "";
  const session = sessionStorage.getItem("darkroom-openai-key") || "";
  const key = session || remembered;
  $("apiKeyInput").value = key;
  if ($("apiKeyInputModal")) $("apiKeyInputModal").value = key;
  $("rememberKeyInput").checked = Boolean(remembered || !session);
  if ($("rememberKeyInputModal")) $("rememberKeyInputModal").checked = Boolean(remembered || !session);
}

async function readClipboardText() {
  if (window.darkroomClipboard?.readText) {
    return await window.darkroomClipboard.readText();
  }
  if (navigator.clipboard?.readText) {
    return await navigator.clipboard.readText();
  }
  return "";
}

async function writeClipboardText(text) {
  if (window.darkroomClipboard?.writeText) {
    await window.darkroomClipboard.writeText(text);
    return;
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
  }
}

async function pasteApiKeyFromClipboard() {
  const input = $("apiKeyInputModal") || $("apiKeyInput");
  const clipboardText = await readClipboardText();
  const key = String(clipboardText || "").trim().replace(/\s+/g, "");
  if (!key) {
    if ($("apiKeyModalStatus")) $("apiKeyModalStatus").textContent = "Clipboard does not contain an API key.";
    $("aiResult").textContent = "Clipboard does not contain an API key.";
    return;
  }
  $("apiKeyInput").value = key;
  if ($("apiKeyInputModal")) $("apiKeyInputModal").value = key;
  saveApiKey(key);
  input.focus();
  input.select();
  if ($("apiKeyModalStatus")) $("apiKeyModalStatus").textContent = "API key pasted from clipboard.";
  $("aiResult").textContent = "API key pasted from clipboard.";
}

function looksLikeApiKey(value) {
  const key = String(value || "").trim();
  return /^sk-[A-Za-z0-9_-]{20,}$/.test(key) || /^sk-proj-[A-Za-z0-9_-]{20,}$/.test(key);
}

async function autofillApiKeyFromClipboard() {
  const clipboardText = await readClipboardText();
  const key = String(clipboardText || "").trim().replace(/\s+/g, "");
  if (!looksLikeApiKey(key)) return false;
  $("apiKeyInput").value = key;
  if ($("apiKeyInputModal")) $("apiKeyInputModal").value = key;
  saveApiKey(key);
  if ($("apiKeyModalStatus")) $("apiKeyModalStatus").textContent = "API key loaded from clipboard.";
  $("aiResult").textContent = "API key loaded from clipboard.";
  return true;
}

function copyApiKeyToClipboard() {
  const input = $("apiKeyInputModal") || $("apiKeyInput");
  const key = input.value.replace(/\s+/g, "");
  if (!key) {
    if ($("apiKeyModalStatus")) $("apiKeyModalStatus").textContent = "API key field is empty.";
    $("aiResult").textContent = "API key field is empty.";
    return;
  }
  writeClipboardText(key).catch(() => {});
  $("apiKeyInput").value = key;
  if ($("apiKeyInputModal")) $("apiKeyInputModal").value = key;
  if ($("apiKeyModalStatus")) $("apiKeyModalStatus").textContent = "API key copied to clipboard.";
  $("aiResult").textContent = "API key copied to clipboard.";
}

function clearApiKeyField() {
  $("apiKeyInput").value = "";
  if ($("apiKeyInputModal")) $("apiKeyInputModal").value = "";
  saveApiKey("");
  if ($("apiKeyModalStatus")) $("apiKeyModalStatus").textContent = "API key cleared.";
  $("aiResult").textContent = "API key cleared.";
}

function handleApiKeyPasteKeydown(event, inputId) {
  if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "v") return false;
  const input = $(inputId);
  if (!input) return false;
  event.preventDefault();
  pasteApiKeyFromClipboard();
  return true;
}

function syncApiKeyInputs(source) {
  const key = source.value.replace(/\s+/g, "");
  $("apiKeyInput").value = key;
  if ($("apiKeyInputModal") && source !== $("apiKeyInputModal")) $("apiKeyInputModal").value = key;
  saveApiKey(key);
}

function openApiKeyModal() {
  loadApiKey();
  const modal = $("apiKeyModal");
  modal.classList.remove("is-hidden");
  modal.setAttribute("aria-hidden", "false");
  setTimeout(() => {
    const input = $("apiKeyInputModal");
    input.focus();
    input.select();
  }, 0);
  autofillApiKeyFromClipboard().catch(() => {});
}

function closeApiKeyModal() {
  const modal = $("apiKeyModal");
  modal.classList.add("is-hidden");
  modal.setAttribute("aria-hidden", "true");
}

function savePreset() {
  const name = prompt("Preset name");
  if (!name) return;
  const values = {};
  Object.keys(defaultAdjustments).forEach((key) => {
    if (!key.startsWith("watermark")) values[key] = state.adjustments[key];
  });
  state.customPresets.push({ name, desc: "Saved by you", values });
  localStorage.setItem("darkroom-presets", JSON.stringify(state.customPresets));
  renderPresets();
}

function exportPresets() {
  const blob = new Blob([JSON.stringify(state.customPresets, null, 2)], { type: "application/json" });
  downloadBlob(blob, "darkroom-presets.json");
}

function importPresetFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const text = reader.result.toString();
    try {
      const imported = file.name.endsWith(".xmp") ? [parseXmpPreset(text, file.name)] : JSON.parse(text);
      state.customPresets.push(...imported);
      localStorage.setItem("darkroom-presets", JSON.stringify(state.customPresets));
      renderPresets();
    } catch (error) {
      alert("Preset could not be imported.");
    }
  };
  reader.readAsText(file);
}

function parseXmpPreset(text, fallbackName) {
  const read = (name) => {
    const match = text.match(new RegExp(`crs:${name}="([^"]+)"`));
    return match ? Number(match[1]) : 0;
  };
  const nameMatch = text.match(/crs:Name="([^"]+)"/);
  return {
    name: nameMatch ? nameMatch[1] : fallbackName.replace(".xmp", ""),
    desc: "Imported Lightroom XMP",
    values: {
      exposure: read("Exposure2012"),
      contrast: read("Contrast2012"),
      highlights: read("Highlights2012"),
      shadows: read("Shadows2012"),
      whites: read("Whites2012"),
      blacks: read("Blacks2012"),
      saturation: read("Saturation"),
      vibrance: read("Vibrance"),
      temperature: read("Temperature") / 5,
      tint: read("Tint"),
      clarity: read("Clarity2012"),
      sharpen: read("Sharpness"),
      grain: read("GrainAmount"),
      vignette: -read("PostCropVignetteAmount"),
    },
  };
}

function exportImage() {
  const photo = activePhoto();
  if (!photo) return;
  state.fullResolution = true;
  try {
    render();
    const target = resizeForExport();
    target.toBlob((blob) => {
      downloadBlob(blob, `${photo.name.replace(/\.[^.]+$/, "")}-darkroom${exportFileExtension()}`);
      state.fullResolution = false;
      render();
    }, exportMimeType(), exportQualityValue());
  } catch (e) {
    state.fullResolution = false;
    throw e;
  }
}

function viewerPointToCanvas(event) {
  const rect = canvas.getBoundingClientRect();
  const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
  const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
  return { x, y };
}

function bindViewerGestures() {
  const viewer = $("viewer");

  // Double-click viewer → switch to Develop for editing
  viewer.addEventListener("dblclick", (event) => {
    if (!activePhoto()) return;
    if (state.mode === "library") switchMode("develop");
  });

  viewer.addEventListener("wheel", (event) => {
    if (!activePhoto()) return;
    event.preventDefault();
    if (event.ctrlKey) {
      const current = state.zoom === "fit" ? 100 : Number(state.zoom);
      const factor = event.deltaY < 0 ? 1.08 : 0.92;
      setZoomPercent(current * factor);
      return;
    }
    state.panX -= event.deltaX;
    state.panY -= event.deltaY;
    applyViewerTransform();
  }, { passive: false });

  // Return canvas-space handle hit radius as normalized fraction
  function handleHitRadius() {
    const rect = canvas.getBoundingClientRect();
    return Math.max(0.015, 18 / Math.min(rect.width, rect.height || 1));
  }

  // Detect which handle of the selected circle was clicked; returns string or null
  function hitTestHandles(point) {
    const marks = activeMarks();
    const sel = state.selectedMarkIdx;
    if (sel === null) return null;
    const m = marks[sel];
    if (!m || m.type !== "circle") return null;
    const rx = Math.abs(m.x2 - m.x), ry = Math.abs(m.y2 - m.y);
    const hr = handleHitRadius();
    const handles = {
      center: { x: m.x,      y: m.y      },
      top:    { x: m.x,      y: m.y - ry },
      bottom: { x: m.x,      y: m.y + ry },
      left:   { x: m.x - rx, y: m.y      },
      right:  { x: m.x + rx, y: m.y      },
    };
    for (const [name, h] of Object.entries(handles)) {
      const dx = (point.x - h.x), dy = (point.y - h.y);
      if (dx * dx + dy * dy <= hr * hr) return name;
    }
    return null;
  }

  viewer.addEventListener("pointerdown", (event) => {
    if (!activePhoto() || event.button !== 0) return;
    viewer.setPointerCapture(event.pointerId);
    const point = viewerPointToCanvas(event);
    const marks = activeMarks();

    if (state.viewTool === "hand") {
      // Check if clicking a handle on the selected circle
      const handle = hitTestHandles(point);
      if (handle) {
        const m = marks[state.selectedMarkIdx];
        state.dragHandle = { handle, startMark: { ...m }, startPoint: { ...point } };
        return;
      }
      // Check if clicking inside any circle to select it
      const hitIdx = marks.findLastIndex((m) => {
        if (m.type !== "circle") return false;
        const dx = (point.x - m.x) / Math.abs(m.x2 - m.x || 0.01);
        const dy = (point.y - m.y) / Math.abs(m.y2 - m.y || 0.01);
        return dx * dx + dy * dy <= 1.0;
      });
      if (hitIdx !== -1) {
        state.selectedMarkIdx = hitIdx;
        render();
        updateLocalMarkPanel();
        return;
      }
      // Deselect if clicked outside all circles, then start pan
      if (state.selectedMarkIdx !== null) {
        state.selectedMarkIdx = null;
        render();
        updateLocalMarkPanel();
      }
      state.isPanning = true;
      state.panStart = { x: event.clientX, y: event.clientY, panX: state.panX, panY: state.panY };
      viewer.classList.add("panning");
      return;
    }

    // Circle / arrow drawing mode
    const defaults = state.viewTool === "circle"
      ? { exposure: 0, contrast: 0, highlights: 0, shadows: 0, whites: 0, blacks: 0,
          clarity: 0, saturation: 0, temperature: 0, tint: 0, feather: 0.25, invert: false }
      : {};
    state.drawingMark = { type: state.viewTool, x: point.x, y: point.y, x2: point.x, y2: point.y, ...defaults };
    drawAnnotationOverlay();
  });

  viewer.addEventListener("pointermove", (event) => {
    if (state.dragHandle) {
      const point = viewerPointToCanvas(event);
      const marks = activeMarks();
      const m = marks[state.selectedMarkIdx];
      if (!m) { state.dragHandle = null; return; }
      const sm = state.dragHandle.startMark;
      const sp = state.dragHandle.startPoint;
      const dx = point.x - sp.x, dy = point.y - sp.y;
      const { handle } = state.dragHandle;
      if (handle === "center") {
        m.x = clamp(sm.x + dx, 0.01, 0.99);
        m.y = clamp(sm.y + dy, 0.01, 0.99);
        m.x2 = clamp(sm.x2 + dx, 0.01, 0.99);
        m.y2 = clamp(sm.y2 + dy, 0.01, 0.99);
      } else if (handle === "right")  { m.x2 = clamp(sm.x + Math.abs(sm.x2 - sm.x) + dx, sm.x + 0.01, 1); }
        else if (handle === "left")   { m.x2 = clamp(sm.x - Math.abs(sm.x2 - sm.x) - dx, 0, sm.x - 0.01); }
        else if (handle === "bottom") { m.y2 = clamp(sm.y + Math.abs(sm.y2 - sm.y) + dy, sm.y + 0.01, 1); }
        else if (handle === "top")    { m.y2 = clamp(sm.y - Math.abs(sm.y2 - sm.y) - dy, 0, sm.y - 0.01); }
      scheduleRender();
      return;
    }
    if (state.isPanning && state.panStart) {
      state.panX = state.panStart.panX + event.clientX - state.panStart.x;
      state.panY = state.panStart.panY + event.clientY - state.panStart.y;
      applyViewerTransform();
      return;
    }
    if (!state.drawingMark) return;
    const point = viewerPointToCanvas(event);
    state.drawingMark.x2 = point.x;
    state.drawingMark.y2 = point.y;
    drawAnnotationOverlay();
  });

  const finishPointer = (event) => {
    if (state.dragHandle) {
      state.dragHandle = null;
      render();
      return;
    }
    if (state.isPanning) {
      state.isPanning = false;
      state.panStart = null;
      viewer.classList.remove("panning");
    }
    if (state.drawingMark) {
      const mark = state.drawingMark;
      state.drawingMark = null;
      annotationCtx.clearRect(0, 0, annotationCanvas.width, annotationCanvas.height);
      annotationCanvas.style.display = "none";
      if (Math.abs(mark.x2 - mark.x) > 0.01 || Math.abs(mark.y2 - mark.y) > 0.01) {
        marks.push(mark);
        if (mark.type === "circle") {
          state.selectedMarkIdx = marks.length - 1;
          switchMode("develop");
          updateLocalMarkPanel();
        }
        render();
      }
    }
    try { viewer.releasePointerCapture(event.pointerId); } catch {}
  };
  viewer.addEventListener("pointerup", finishPointer);
  viewer.addEventListener("pointercancel", finishPointer);
}

async function saveImageToFolder() {
  const photo = activePhoto();
  if (!photo) return;
  state.fullResolution = true;
  let blob;
  let filename;
  try {
    render();
    filename = `${photo.name.replace(/\.[^.]+$/, "")}-darkroom${exportFileExtension()}`;
    const target = resizeForExport();
    blob = await new Promise((resolve) => target.toBlob(resolve, exportMimeType(), exportQualityValue()));
  } finally {
    state.fullResolution = false;
    render();
  }

  if ("showSaveFilePicker" in window) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: currentExportFormat() === "jpeg"
          ? [{ description: "JPEG image", accept: { "image/jpeg": [".jpg", ".jpeg"] } }]
          : [{ description: "PNG image", accept: { "image/png": [".png"] } }],
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      $("statusText").textContent = `Saved: ${filename}`;
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
      $("statusText").textContent = `Save failed: ${error.message}`;
    }
  }

  downloadBlob(blob, filename);
  $("statusText").textContent = "Browser does not support folder save; downloaded instead.";
}

function resizeForExport() {
  const width = Number($("exportWidth")?.value || 0);
  const height = Number($("exportHeight")?.value || 0);
  if (!width && !height) return canvas;
  const ratio = canvas.width / canvas.height;
  const out = document.createElement("canvas");
  out.width = width || Math.round(height * ratio);
  out.height = height || Math.round(width / ratio);
  out.getContext("2d").drawImage(canvas, 0, 0, out.width, out.height);
  return out;
}

async function exportAll() {
  const currentId = state.activeId;
  const preloaded = new Set(state.photos.filter((p) => p.previewImage).map((p) => p.id));
  let done = 0;

  state.fullResolution = true;
  try {
    for (const photo of state.photos) {
      state.activeId = photo.id;
      resetEditForPhoto(photo);

      if (!photo.previewImage) {
        ensurePreviewLoaded(photo);
        await new Promise((resolve) => {
          const check = setInterval(() => {
            if (photo.previewImage || !photo._loadingPreview) { clearInterval(check); resolve(); }
          }, 30);
          setTimeout(() => { clearInterval(check); resolve(); }, 30000);
        });
      }

      render();
      const target = resizeForExport();
      const blob = await new Promise((resolve) => target.toBlob(resolve, exportMimeType(), exportQualityValue()));
      if (blob) downloadBlob(blob, `${photo.name.replace(/\.[^.]+$/, "")}-darkroom${exportFileExtension()}`);

      if (!preloaded.has(photo.id)) {
        photo.previewImage = null;
        photo._loadingPreview = false;
        photo._thumbPlaceholder = null;
      }

      done++;
      $("statusText").textContent = `Exporting ${done} / ${state.photos.length}...`;
      await new Promise((r) => setTimeout(r, 20));
    }
  } finally {
    state.fullResolution = false;
  }

  state.activeId = currentId;
  resetEditForPhoto(activePhoto());
  renderFilmstrip();
  render();
  $("statusText").textContent = `${done} photo${done !== 1 ? "s" : ""} exported.`;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function switchMode(mode) {
  // Leaving loupe when switching to any edit/develop mode so panels become visible
  if (state.loupe && mode !== "library") {
    state.loupe = false;
    document.querySelector(".app").classList.remove("loupe-mode");
    $("loupeBtn").textContent = "Detail";
  }
  state.mode = mode;
  const appEl = document.querySelector(".app");
  appEl.classList.toggle("mode-library", mode === "library");
  appEl.classList.toggle("mode-develop", mode === "develop");
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  document.querySelectorAll("[data-panel]").forEach((panel) => {
    const visible = panel.dataset.panel.split(" ").includes(mode);
    panel.classList.toggle("is-hidden", !visible);
  });
  $("statusText").textContent = mode === "library"
    ? "Library"
    : mode === "develop"
      ? "Develop"
      : mode === "masking"
        ? "Masking"
        : "Export";
  updateLocalMarkPanel();
  setTimeout(fitCanvasToViewer, 50);
}

function bindEvents() {
  loadApiKey();
  $("openApiKeyBtn").addEventListener("click", openApiKeyModal);
  $("closeApiKeyBtn").addEventListener("click", closeApiKeyModal);
  $("apiKeyModal").addEventListener("click", (event) => {
    if (event.target === $("apiKeyModal")) closeApiKeyModal();
  });
  $("apiKeyInput").addEventListener("change", () => syncApiKeyInputs($("apiKeyInput")));
  $("apiKeyInput").addEventListener("input", () => syncApiKeyInputs($("apiKeyInput")));
  $("apiKeyInput").addEventListener("keydown", (event) => handleApiKeyPasteKeydown(event, "apiKeyInput"));
  $("rememberKeyInput").addEventListener("change", () => {
    if ($("rememberKeyInputModal")) $("rememberKeyInputModal").checked = $("rememberKeyInput").checked;
    saveApiKey($("apiKeyInput").value.replace(/\s+/g, ""));
  });
  $("apiKeyInputModal").addEventListener("change", () => syncApiKeyInputs($("apiKeyInputModal")));
  $("apiKeyInputModal").addEventListener("input", () => syncApiKeyInputs($("apiKeyInputModal")));
  $("apiKeyInputModal").addEventListener("keydown", (event) => handleApiKeyPasteKeydown(event, "apiKeyInputModal"));
  $("rememberKeyInputModal").addEventListener("change", () => {
    $("rememberKeyInput").checked = $("rememberKeyInputModal").checked;
    saveApiKey($("apiKeyInput").value.replace(/\s+/g, ""));
  });
  $("pasteApiKeyBtn").addEventListener("click", pasteApiKeyFromClipboard);
  $("copyApiKeyBtn").addEventListener("click", copyApiKeyToClipboard);
  $("clearApiKeyBtn").addEventListener("click", clearApiKeyField);
  $("pasteApiKeyBtnModal").addEventListener("click", pasteApiKeyFromClipboard);
  $("copyApiKeyBtnModal").addEventListener("click", copyApiKeyToClipboard);
  $("clearApiKeyBtnModal").addEventListener("click", clearApiKeyField);
  $("apiKeyInput").addEventListener("paste", async (event) => {
    const pasted = event.clipboardData?.getData("text") || "";
    if (!pasted) return;
    event.preventDefault();
    const key = pasted.replace(/\s+/g, "");
    $("apiKeyInput").value = key;
    if ($("apiKeyInputModal")) $("apiKeyInputModal").value = key;
    saveApiKey(key);
  });
  $("apiKeyInputModal").addEventListener("paste", async (event) => {
    const pasted = event.clipboardData?.getData("text") || "";
    if (!pasted) return;
    event.preventDefault();
    const key = pasted.replace(/\s+/g, "");
    $("apiKeyInput").value = key;
    $("apiKeyInputModal").value = key;
    saveApiKey(key);
  });
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => switchMode(button.dataset.mode));
  });
  $("fileInput").addEventListener("change", (event) => importPhotos(event.target.files));
  $("cameraFolderInput").addEventListener("change", (event) => {
    importPhotos(event.target.files);
    $("cameraStatus").textContent = `${event.target.files.length} files scanned - importing JPG, PNG, WebP and RAW...`;
    event.target.value = "";
  });
  $("cameraImportBtn").addEventListener("click", () => $("cameraFolderInput").click());
  $("cameraSource").addEventListener("change", (event) => {
    const messages = {
      folder: "Choose DCIM from an SD card or USB-mounted camera.",
      eos: "Set your camera utility app (EOS Utility, Nikon Transfer, Sony Imaging Edge, etc.) to save into a folder, then choose that folder here.",
      desktop: "Requires a desktop bridge for direct tethered shooting control.",
    };
    $("cameraStatus").textContent = messages[event.target.value];
  });
  $("logoInput").addEventListener("change", (event) => loadLogo(event.target.files[0]));
  $("exportFormat").addEventListener("change", (event) => {
    state.exportFormat = event.target.value;
    syncExportControls();
  });
  $("exportQuality").addEventListener("input", () => {
    $("exportQualityOut").textContent = $("exportQuality").value;
  });
  $("exportBtn").addEventListener("click", exportImage);
  $("exportPanelBtn").addEventListener("click", exportImage);
  $("saveAsBtn").addEventListener("click", saveImageToFolder);
  $("savePanelBtn").addEventListener("click", saveImageToFolder);
  $("batchExportBtn").addEventListener("click", exportAll);
  $("batchPresetBtn").addEventListener("click", applyPresetToAll);
  $("undoBtn").addEventListener("click", undo);
  $("redoBtn").addEventListener("click", redo);
  $("resetBtn").addEventListener("click", resetEdit);
  $("copyEditBtn").addEventListener("click", copyEdit);
  $("pasteEditBtn").addEventListener("click", pasteEdit);
  $("beforeBtn").addEventListener("click", () => {
    state.showBefore = !state.showBefore;
    if (state.showBefore) state.split = false;
    render();
  });
  $("splitBtn").addEventListener("click", () => {
    state.split = !state.split;
    if (state.split) state.showBefore = false;
    render();
  });
  $("fitBtn").addEventListener("click", () => setZoom("fit"));
  $("zoomSelect").addEventListener("change", (event) => setZoom(event.target.value));
  $("zoomOutBtn").addEventListener("click", () => stepZoom(-1));
  $("zoomInBtn").addEventListener("click", () => stepZoom(1));
  $("zoomResetBtn").addEventListener("click", () => setZoom("100"));
  $("loupeBtn").addEventListener("click", toggleLoupe);
  document.querySelectorAll("[data-view-tool]").forEach((button) => {
    button.addEventListener("click", () => {
      setViewTool(button.dataset.viewTool);
      if (button.dataset.viewTool === "circle" && activePhoto()) switchMode("develop");
    });
  });
  $("cutMarkBtn").addEventListener("click", cutLastMark);
  $("pasteMarkBtn").addEventListener("click", pasteMark);
  $("clearMarksBtn").addEventListener("click", clearMarks);
  $("rotateLeftBtn").addEventListener("click", () => { pushHistory(); state.rotation -= 90; render(); });
  $("rotateRightBtn").addEventListener("click", () => { pushHistory(); state.rotation += 90; render(); });
  $("cropToggleBtn").addEventListener("click", () => { state.crop = !state.crop; render(); });
  $("applyCropBtn").addEventListener("click", applyCrop);
  $("resetCropBtn").addEventListener("click", () => {
    const photo = activePhoto();
    if (!photo) return;
    pushHistory();
    delete photo.crop;
    render();
  });
  $("autoBtn").addEventListener("click", autoEnhance);
  $("suggestBtn").addEventListener("click", suggestPreset);
  $("autoCropBtn").addEventListener("click", autoCrop);
  $("bgBlurBtn").addEventListener("click", backgroundBlur);
  $("retouchBtn").addEventListener("click", faceRetouch);
  $("upscaleBtn").addEventListener("click", upscalePreview);
  $("aiEditBtn").addEventListener("click", runOpenAiEdit);
  $("aiTestBtn").addEventListener("click", testOpenAiKey);
  $("presetCategory").addEventListener("change", () => {
    renderPresets();
    applyPreset(selectedPreset());
  });
  $("presetSelect").addEventListener("change", () => applyPreset(selectedPreset()));
  $("applyPresetBtn").addEventListener("click", () => applyPreset(selectedPreset()));
  $("savePresetBtn").addEventListener("click", savePreset);
  $("presetExportBtn").addEventListener("click", exportPresets);
  $("snapshotBtn").addEventListener("click", createSnapshot);
  $("presetImport").addEventListener("change", (event) => {
    if (event.target.files[0]) importPresetFile(event.target.files[0]);
  });
  $("watermarkText").addEventListener("input", render);
  $("watermarkPosition").addEventListener("change", render);
  const fontNames = {
    "'Dancing Script', cursive": "Dancing Script",
    "'Great Vibes', cursive": "Great Vibes",
    "'Sacramento', cursive": "Sacramento",
    "'Satisfy', cursive": "Satisfy",
    "'Pacifico', cursive": "Pacifico",
  };
  function updateFontPreview() {
    const sel = $("watermarkFont");
    const preview = $("fontPreview");
    const text = $("watermarkText").value.trim() || "Baris A.";
    const family = sel.value;
    const name = fontNames[family] || family;
    preview.innerHTML = `<span style="font-family:${family};font-size:22px;color:#ddd;">${text}</span><span style="margin-left:8px;font-size:10px;color:#666;">${name}</span>`;
    render();
  }
  $("watermarkFont").addEventListener("change", updateFontPreview);
  updateFontPreview();
  document.querySelectorAll("[data-rating]").forEach((button) => {
    button.addEventListener("click", () => {
      const photo = activePhoto();
      if (!photo) return;
      photo.rating = Number(button.dataset.rating);
      updateMetadata();
    });
  });
  $("flagBtn").addEventListener("click", () => {
    const photo = activePhoto();
    if (!photo) return;
    photo.flag = photo.flag === "pick" ? "reject" : photo.flag === "reject" ? "none" : "pick";
    updateMetadata();
  });
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openApiKeyModal();
      return;
    }
    if (event.key === "Escape" && !$("apiKeyModal").classList.contains("is-hidden")) {
      closeApiKeyModal();
      return;
    }
    if (["INPUT", "SELECT", "TEXTAREA"].includes(event.target.tagName)) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
      event.shiftKey ? redo() : undo();
      return;
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "c") {
      copyEdit();
      return;
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "v") {
      pasteEdit();
      return;
    }
    if (event.key === "Delete" || event.key === "Backspace") {
      cutLastMark();
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const app = document.querySelector(".app");
      app.classList.toggle("panels-hidden");
      setTimeout(fitCanvasToViewer, 50);
      return;
    }
    if (event.key === "d" || event.key === "D") {
      if (activePhoto()) { switchMode("develop"); return; }
    }
    if (event.key === "g" || event.key === "G") {
      switchMode("library"); return;
    }
    if (event.key === "Escape") {
      if (state.viewTool !== "hand") { setViewTool("hand"); return; }
      if (state.selectedMarkIdx !== null) {
        state.selectedMarkIdx = null; render(); updateLocalMarkPanel(); return;
      }
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectRelativePhoto(1);
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectRelativePhoto(-1);
      return;
    }
  });
  document.querySelectorAll("[data-mask]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-mask]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.mask = button.dataset.mask;
      render();
    });
  });
}

buildControls();
buildLocalMarkControls();
if ($("exportFormat")) $("exportFormat").value = state.exportFormat;
syncExportControls();
bindEvents();
bindViewerGestures();
bindToneCurveCanvas();
renderPresets();
setViewTool("hand");
switchMode("library");
updateHistoryBox();
clearCanvas();
