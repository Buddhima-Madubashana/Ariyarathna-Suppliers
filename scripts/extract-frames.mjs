import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import path from 'node:path';
import ffmpegPath from 'ffmpeg-static';
import sharp from 'sharp';

sharp.cache(false);

const execFileAsync = promisify(execFile);
const rootDir = process.cwd();
const videosDir = path.join(rootDir, 'assets-source', 'videos');
const outBase = path.join(rootDir, 'public', 'frames');

const VIDEO_FILES = ['t1.mp4', 't2.mp4', 't3.mp4', 't4.mp4'];

async function cleanDir(dir) {
  await fs.rm(dir, { recursive: true, force: true });
  await fs.mkdir(dir, { recursive: true });
}

async function countVideoFrames(videoPath) {
  const { stderr } = await execFileAsync(
    ffmpegPath,
    ['-i', videoPath, '-map', '0:v:0', '-f', 'null', '-'],
    { maxBuffer: 1024 * 1024 * 10 }
  );
  const matches = [...String(stderr).matchAll(/frame=\s*(\d+)/g)];
  const count = Number(matches.at(-1)?.[1] || 0);
  if (!count) {
    throw new Error(`Could not determine frame count for ${videoPath}`);
  }
  return count;
}

/**
 * Compute evenly spaced source frame indices for a clip.
 * For non-final clips, omit the last frame (frameCount - 1) because it duplicates
 * frame 0 of the following transition clip where clips join.
 * For the final clip, include frameCount - 1 so the sequence ends on the exact final keyframe.
 */
function buildSampleIndices(sourceFrames, targetCount, includeLastFrame) {
  const lastIdx = sourceFrames - 1;
  const divisor = includeLastFrame ? Math.max(1, targetCount - 1) : targetCount;
  const indices = [];
  for (let i = 0; i < targetCount; i++) {
    const idx = Math.min(lastIdx, Math.round((i * lastIdx) / divisor));
    indices.push(idx);
  }
  return indices;
}

async function extractClipFrames({
  videoPath,
  indices,
  width,
  quality,
  tempDir,
}) {
  await cleanDir(tempDir);
  const selectExpr = indices.map((n) => `eq(n\\,${n})`).join('+');
  const filter = `select='${selectExpr}',scale=${width}:-2:flags=lanczos`;

  const args = [
    '-y',
    '-i',
    videoPath,
    '-vf',
    filter,
    '-vsync',
    '0',
    '-c:v',
    'libwebp',
    '-quality',
    String(quality),
    '-compression_level',
    '4',
    '-preset',
    'picture',
    path.join(tempDir, 'clip-%04d.webp'),
  ];

  await execFileAsync(ffmpegPath, args, { maxBuffer: 1024 * 1024 * 20 });
  const files = (await fs.readdir(tempDir))
    .filter((f) => f.endsWith('.webp'))
    .sort();

  if (files.length !== indices.length) {
    throw new Error(
      `Expected ${indices.length} frames from ${path.basename(videoPath)}, got ${files.length}`
    );
  }
  return files.map((f) => path.join(tempDir, f));
}

async function computeMeanAbsDiff(fileA, fileB) {
  const [rawA, rawB] = await Promise.all([fs.readFile(fileA), fs.readFile(fileB)]);
  const [bufA, bufB] = await Promise.all([
    sharp(rawA).resize(64, 36).raw().toBuffer(),
    sharp(rawB).resize(64, 36).raw().toBuffer(),
  ]);
  let sum = 0;
  for (let i = 0; i < bufA.length; i++) {
    sum += Math.abs(bufA[i] - bufB[i]);
  }
  return sum / bufA.length;
}

async function extractTier({ name, width, framesPerClip, quality, clipFrameCounts }) {
  const outDir = path.join(outBase, name);
  const tmpBase = path.join(outBase, `.tmp-${name}`);
  await cleanDir(outDir);
  await cleanDir(tmpBase);

  console.log(
    `Extracting ${name} tier (${width}px wide, ${framesPerClip}/clip = ${framesPerClip * VIDEO_FILES.length} total, q=${quality})...`
  );

  // Extract all 4 clips in parallel
  const clipResults = await Promise.all(
    VIDEO_FILES.map((file, clipIdx) => {
      const videoPath = path.join(videosDir, file);
      const isLast = clipIdx === VIDEO_FILES.length - 1;
      const indices = buildSampleIndices(clipFrameCounts[clipIdx], framesPerClip, isLast);
      return extractClipFrames({
        videoPath,
        indices,
        width,
        quality,
        tempDir: path.join(tmpBase, `clip-${clipIdx}`),
      });
    })
  );

  // Assemble sequentially into frame-0001.webp .. frame-NNNN.webp,
  // additionally verifying no accidental near-identical duplicate frame at clip joins.
  const allTempFiles = [];
  const joinIndices = [];
  for (let c = 0; c < clipResults.length; c++) {
    if (c > 0) joinIndices.push(allTempFiles.length - 1);
    allTempFiles.push(...clipResults[c]);
  }

  // Check mean pixel difference across each clip boundary
  for (const j of joinIndices) {
    const diff = await computeMeanAbsDiff(allTempFiles[j], allTempFiles[j + 1]);
    console.log(
      `  [${name}] Join boundary frame ${j + 1} -> ${j + 2}: mean pixel diff = ${diff.toFixed(2)}`
    );
    if (diff < 0.35) {
      console.log(`  [${name}] Removing duplicate join frame at position ${j + 2}`);
      allTempFiles.splice(j + 1, 1);
    }
  }

  let totalBytes = 0;
  let minBytes = Infinity;
  let maxBytes = 0;

  for (let i = 0; i < allTempFiles.length; i++) {
    const dest = path.join(outDir, `frame-${String(i + 1).padStart(4, '0')}.webp`);
    await fs.rename(allTempFiles[i], dest);
    const stat = await fs.stat(dest);
    totalBytes += stat.size;
    if (stat.size < minBytes) minBytes = stat.size;
    if (stat.size > maxBytes) maxBytes = stat.size;
  }

  await fs.rm(tmpBase, { recursive: true, force: true });

  const firstMeta = await sharp(
    await fs.readFile(path.join(outDir, 'frame-0001.webp'))
  ).metadata();
  const summary = {
    count: allTempFiles.length,
    width: firstMeta.width || width,
    height: firstMeta.height || Math.round((width * 9) / 16),
    totalBytes,
    avgKB: +(totalBytes / allTempFiles.length / 1024).toFixed(1),
    minKB: +(minBytes / 1024).toFixed(1),
    maxKB: +(maxBytes / 1024).toFixed(1),
  };

  console.log(
    `Extracted ${summary.count} ${name} frames (${summary.width}x${summary.height}, ${(totalBytes / 1024 / 1024).toFixed(2)} MB total, avg ${summary.avgKB} KB/frame, range ${summary.minKB}-${summary.maxKB} KB)`
  );

  return summary;
}

async function main() {
  if (!ffmpegPath) {
    throw new Error('ffmpeg-static binary not found');
  }
  await fs.mkdir(outBase, { recursive: true });

  const clipFrameCounts = await Promise.all(
    VIDEO_FILES.map((f) => countVideoFrames(path.join(videosDir, f)))
  );
  console.log('Source clip frame counts:', clipFrameCounts);

  const desktop = await extractTier({
    name: 'desktop',
    width: 1600,
    framesPerClip: 60,
    quality: 62,
    clipFrameCounts,
  });

  const mobile = await extractTier({
    name: 'mobile',
    width: 900,
    framesPerClip: 30,
    quality: 60,
    clipFrameCounts,
  });

  const manifest = {
    desktopCount: desktop.count,
    desktopWidth: desktop.width,
    desktopHeight: desktop.height,
    desktopBytes: desktop.totalBytes,
    mobileCount: mobile.count,
    mobileWidth: mobile.width,
    mobileHeight: mobile.height,
    mobileBytes: mobile.totalBytes,
  };

  await fs.writeFile(
    path.join(outBase, 'manifest.json'),
    JSON.stringify(manifest, null, 2) + '\n'
  );
  console.log('Saved public/frames/manifest.json:', manifest);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
