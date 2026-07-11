const fs = require("fs/promises");
const path = require("path");

const root = __dirname;
const dist = path.join(root, "dist");
const files = ["index.html", "styles.css", "script.js"];

async function build() {
  await fs.rm(dist, { recursive: true, force: true });
  await fs.mkdir(dist, { recursive: true });

  await Promise.all(
    files.map((file) => fs.copyFile(path.join(root, file), path.join(dist, file)))
  );
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
