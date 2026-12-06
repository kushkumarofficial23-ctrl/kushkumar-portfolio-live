#!/usr/bin/env node
/**
 * Portfolio Ad Upload Automation for kushkumar.online.
 * Copies (and optionally optimizes with ffmpeg) a video or image into src/assets/,
 * registers it in src/data/portfolio-ads.ts, and optionally verifies & pushes to GitHub.
 */
import { execFileSync, spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSETS_DIR = path.join(ROOT, "src", "assets");
const DATA_FILE = path.join(ROOT, "src", "data", "portfolio-ads.ts");
const VIDEO_EXTS = new Set([".mp4", ".mov", ".webm", ".m4v"]);
const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MAX_VERCEL_FILE_MB = 95;
const AUTO_COMPRESS_THRESHOLD_MB = 8;

function parseArgs(argv) {
  const opts = {
    position: "top",
    compress: "auto",
    build: false,
    push: false,
    story: false,
    isNew: false,
    addCategory: false,
    list: false,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--list") opts.list = true;
    else if (arg === "--story") opts.story = true;
    else if (arg === "--new") opts.isNew = true;
    else if (arg === "--add-category" || arg === "--new-category") opts.addCategory = true;
    else if (arg === "--build") opts.build = true;
    else if (arg === "--push") {
      opts.push = true;
      opts.build = true;
    } else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--compress") opts.compress = "always";
    else if (arg === "--no-compress") opts.compress = "never";
    else if (arg.startsWith("--") && i + 1 < argv.length) opts[arg.slice(2)] = argv[++i];
    else throw new Error(`Unknown or incomplete argument: ${arg}`);
  }
  return opts;
}

function toSlug(input) {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 48) || "ad_asset"
  );
}

function toImportIdentifier(slug, isImage, existingSource) {
  const parts = slug.split("_").filter(Boolean);
  const pascal = parts.map((p) => p[0].toUpperCase() + p.slice(1)).join("");
  const base = `${isImage ? "img" : "v"}${pascal}`;
  let name = base;
  let n = 2;
  while (new RegExp(`\\bimport\\s+${name}\\b`).test(existingSource)) name = `${base}${n++}`;
  return name;
}

function readFilters(source) {
  const match = source.match(/export const FILTERS = \[([\s\S]*?)\] as const;/);
  if (!match) throw new Error("Could not locate FILTERS in src/data/portfolio-ads.ts");
  return [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

function resolveFfmpeg() {
  const res = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  if (res.status === 0) return "ffmpeg";
  if (process.platform === "win32" && process.env.LOCALAPPDATA) {
    const candidates = [
      path.join(process.env.LOCALAPPDATA, "Microsoft", "WinGet", "Links", "ffmpeg.exe"),
      path.join(
        process.env.LOCALAPPDATA,
        "Programs",
        "ffmpeg",
        "ffmpeg-9.1-essentials_build",
        "bin",
        "ffmpeg.exe",
      ),
    ];
    for (const candidate of candidates) {
      if (existsSync(candidate)) return candidate;
    }
  }
  return null;
}

function hasFfmpeg() {
  return Boolean(resolveFfmpeg());
}

function runNpm(args) {
  const res =
    process.platform === "win32"
      ? spawnSync("cmd.exe", ["/c", "npm.cmd", ...args], { cwd: ROOT, stdio: "inherit" })
      : spawnSync("npm", args, { cwd: ROOT, stdio: "inherit" });
  if (res.status !== 0) process.exit(res.status ?? 1);
}

function runGit(args) {
  execFileSync("git", args, {
    cwd: ROOT,
    stdio: "inherit",
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GCM_INTERACTIVE: "never" },
  });
}

function prepareAsset({ sourcePath, slug, ext, compress, dryRun }) {
  const isImage = IMAGE_EXTS.has(ext);
  const isVideo = VIDEO_EXTS.has(ext);
  if (!isImage && !isVideo) throw new Error(`Unsupported media type: ${ext}`);

  const targetExt = isVideo ? ".mp4" : ext;
  let filename = `${slug}${targetExt}`;
  let suffix = 2;
  while (existsSync(path.join(ASSETS_DIR, filename))) filename = `${slug}_${suffix++}${targetExt}`;
  const destPath = path.join(ASSETS_DIR, filename);

  const sizeMb = statSync(sourcePath).size / (1024 * 1024);
  if (sizeMb > MAX_VERCEL_FILE_MB) {
    throw new Error(
      `Input file is ${sizeMb.toFixed(1)} MB; files over ${MAX_VERCEL_FILE_MB} MB risk exceeding GitHub/Vercel 100 MB limits.`,
    );
  }

  const shouldCompress =
    isVideo &&
    (compress === "always" ||
      (compress === "auto" && (sizeMb > AUTO_COMPRESS_THRESHOLD_MB || ext !== ".mp4")));

  if (dryRun) {
    console.log(
      `[dry-run] Would save src/assets/${filename} (source ${sizeMb.toFixed(2)} MB, ffmpeg=${hasFfmpeg()}, compress=${shouldCompress})`,
    );
    return { filename, isImage };
  }

  mkdirSync(ASSETS_DIR, { recursive: true });
  const ffmpegBin = resolveFfmpeg();
  if (shouldCompress && ffmpegBin) {
    console.log(
      `Optimizing ${path.basename(sourcePath)} (${sizeMb.toFixed(2)} MB) with ffmpeg (-movflags +faststart)...`,
    );
    execFileSync(
      ffmpegBin,
      [
        "-y",
        "-i",
        sourcePath,
        "-vf",
        "scale='min(1080,iw)':-2",
        "-c:v",
        "libx264",
        "-preset",
        "slow",
        "-crf",
        "24",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-movflags",
        "+faststart",
        destPath,
      ],
      { stdio: "inherit" },
    );
  } else {
    if (shouldCompress) {
      console.warn(
        `ffmpeg not found; copying original (${sizeMb.toFixed(2)} MB). Install ffmpeg later for automatic compression.`,
      );
    }
    copyFileSync(sourcePath, destPath);
  }
  const finalMb = statSync(destPath).size / (1024 * 1024);
  console.log(`Saved src/assets/${filename} (${finalMb.toFixed(2)} MB)`);
  return { filename, isImage };
}

function insertAdEntry(
  source,
  {
    importName,
    filename,
    title,
    tag,
    metric,
    category,
    isImage,
    story,
    isNew,
    position,
    addCategory,
  },
) {
  const filters = readFilters(source);
  if (category === "All") throw new Error('Category cannot be "All". Pick a specific category.');
  if (!filters.includes(category)) {
    if (!addCategory) {
      throw new Error(
        `Unknown category "${category}". Available: ${filters.filter((f) => f !== "All").join(", ")}. Pass --add-category to create it.`,
      );
    }
    source = source.replace(
      /(export const FILTERS = \[\r?\n[\s\S]*?)(\r?\n\] as const;)/,
      `$1\n  ${JSON.stringify(category)},$2`,
    );
  }

  const importLine = `import ${importName} from "@/assets/${filename}";`;
  source = source.replace(/(import [^\r\n]+;\r?\n)(?!import )/, `$1${importLine}\n`);

  const lines = [
    `  {`,
    `    src: ${importName},`,
    `    title: ${JSON.stringify(title)},`,
    `    tag: ${JSON.stringify(tag)},`,
    `    metric: ${JSON.stringify(metric)},`,
    ...(isImage ? [`    media: "image",`] : []),
    `    category: ${JSON.stringify(category)},`,
    ...(story ? [`    story: true,`] : []),
    ...(isNew ? [`    isNew: true,`] : []),
    `  },`,
  ];
  const block = lines.join("\n");

  if (position === "bottom") {
    source = source.replace(
      /(export const WORK: PortfolioItem\[\] = \[\r?\n[\s\S]*?)(\r?\n\];)/,
      `$1\n${block}$2`,
    );
  } else {
    source = source.replace(/(export const WORK: PortfolioItem\[\] = \[\r?\n)/, `$1${block}\n`);
  }
  return source;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const source = readFileSync(DATA_FILE, "utf8");
  if (opts.list) {
    console.log(
      "Categories:",
      readFilters(source)
        .filter((f) => f !== "All")
        .join(" | "),
    );
    const count = (source.match(/\r?\n  \{\r?\n    src:/g) ?? []).length;
    console.log(`Total WORK entries: ${count}`);
    return;
  }

  if (!opts.file || !opts.title || !opts.category) {
    console.error(
      'Usage: npm run add-ad -- --file <path> --title "<Title>" --category "<Category>" [--tag "<Hook>"] [--metric "<Label>"] [--story] [--new] [--add-category] [--position top|bottom] [--build] [--push] [--dry-run]',
    );
    process.exit(1);
  }

  const resolvedFile = path.resolve(opts.file);
  if (!existsSync(resolvedFile)) throw new Error(`Media file not found: ${resolvedFile}`);

  const ext = path.extname(resolvedFile).toLowerCase();
  const slug = toSlug(opts.name ?? opts.title);
  const { filename, isImage } = prepareAsset({
    sourcePath: resolvedFile,
    slug,
    ext,
    compress: opts.compress,
    dryRun: opts.dryRun,
  });
  const importName = toImportIdentifier(
    path.basename(filename, path.extname(filename)),
    isImage,
    source,
  );

  const updated = insertAdEntry(source, {
    importName,
    filename,
    title: opts.title,
    tag: opts.tag ?? "Performance Hook",
    metric: opts.metric ?? (isImage ? "Campaign Still" : `${opts.category} · 9:16 Reels Ad`),
    category: opts.category,
    isImage,
    story: opts.story,
    isNew: opts.isNew,
    position: opts.position,
    addCategory: opts.addCategory,
  });

  if (opts.dryRun) {
    console.log(
      `[dry-run] Would register ${importName} ("${opts.title}", ${opts.category}${opts.isNew ? ", isNew" : ""}) in src/data/portfolio-ads.ts`,
    );
    return;
  }

  writeFileSync(DATA_FILE, updated, "utf8");
  console.log(`Added "${opts.title}" (${opts.category}) to src/data/portfolio-ads.ts`);

  if (opts.build) {
    runNpm(["run", "typecheck"]);
    runNpm(["run", "build"]);
  }
  if (opts.push) {
    runGit(["add", `src/assets/${filename}`, "src/data/portfolio-ads.ts"]);
    runGit(["commit", "-m", `Add portfolio ad: ${opts.title}`]);
    runGit(["push", "origin", "main"]);
  }
}

main();
