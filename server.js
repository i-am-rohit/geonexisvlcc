const fs = require("fs");
const path = require("path");
const express = require("express");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const publicDir = path.join(__dirname, "public");
const audioDir = path.join(publicDir, "audio");
const narrationDir = path.join(audioDir, "narration");
const imagesDir = path.join(publicDir, "images");

function listMp3(dir) {
  try {
    return fs.readdirSync(dir).filter((file) => file.toLowerCase().endsWith(".mp3"));
  } catch {
    return [];
  }
}

function listImages(dir) {
  try {
    return fs.readdirSync(dir).filter((file) =>
      /\.(webp|png|jpe?g|gif|svg)$/i.test(file)
    );
  } catch {
    return [];
  }
}

app.disable("x-powered-by");
app.use(express.json());
app.use(express.static(publicDir, { extensions: ["html"], maxAge: "1h" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    name: "geonexis-presentation",
  });
});

app.get("/api/assets", (_req, res) => {
  res.json({
    background: fs.existsSync(path.join(audioDir, "background.mp3")),
    sfx: listMp3(audioDir).filter((file) => file !== "background.mp3"),
    narration: listMp3(narrationDir),
    images: listImages(imagesDir),
  });
});

app.listen(PORT, () => {
  console.log(`Geonexis presentation running at http://localhost:${PORT}`);
  console.log("Drop audio into public/audio/ and images into public/images/");
});
