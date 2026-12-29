// fotos/*.jpg -> public/img/*.webp (grande e, quando vale a pena, uma de 640 px). Rode: npm run imagens
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
mkdirSync('public/img', { recursive: true });
await Promise.all(readdirSync('fotos').filter((f) => f.endsWith('.jpg')).map(async (f) => {
  const base = f.slice(0, -4), { width } = await sharp('fotos/' + f).metadata();
  await sharp('fotos/' + f).resize({ width: Math.min(width, 1200) }).webp({ quality: 80, effort: 6 }).toFile(`public/img/${base}.webp`);
  if (width > 800) await sharp('fotos/' + f).resize({ width: 640 }).webp({ quality: 78, effort: 6 }).toFile(`public/img/${base}-640.webp`);
}));
