// Imagem que aparece quando alguém compartilha um link do site (1200 x 630).
import sharp from 'sharp';
const foto = await sharp('fotos/851cbe50cfe9da2bed7c67540abd61f1.jpg').resize(600, 630, { fit: 'cover', position: 'top' }).toBuffer();
const logo = await sharp('public/img/logo-interfaces.svg', { density: 160 }).resize({ width: 440 }).png().toBuffer();
const m = await sharp(logo).metadata();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#F7F6EC' } })
  .composite([{ input: foto, left: 600, top: 0 }, { input: logo, left: 80, top: Math.round((630 - m.height) / 2) }]).jpeg({ quality: 84 }).toFile('public/img/compartilhar.jpg');
