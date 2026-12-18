const fs = require("fs"),
  path = require("path");
const code = require("esbuild").buildSync({
  stdin: {
    contents: ["app", "train", "ride"]
      .map((n) => fs.readFileSync(path.join(__dirname, n + ".js"), "utf8"))
      .join("\n"),
    resolveDir: __dirname,
  },
  bundle: true,
  minify: true,
  write: false,
}).outputFiles[0].text;
fs.writeFileSync(
  "index.html",
  fs
    .readFileSync(path.join(__dirname, "base.html"), "utf8")
    .replace(
      "FONT_DATA",
      fs.readFileSync("assets/font.woff2").toString("base64"),
    )
    .replace(
      "SOUND_DATA",
      fs.readFileSync(__dirname + "/ride.mp3").toString("base64"),
    )
    .replace(
      "</html>",
      "<!--" +
        ["font-license", "three-license"]
          .map((n) => fs.readFileSync("assets/" + n + ".txt", "utf8"))
          .join("\n") +
        "--></html>",
    )
    .replace("CODE_DATA", () => code),
);
