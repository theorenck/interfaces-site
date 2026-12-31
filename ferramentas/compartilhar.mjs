// Imagem que aparece quando alguém compartilha um link do site (1200 x 630).
// O WhatsApp às vezes corta no quadrado do meio: o logo cabe inteiro nos 630 px centrais.
import sharp from 'sharp';
const logo = await sharp('public/img/logo-interfaces.svg', { density: 300 }).resize({ width: 560 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#F7F6EC' } })
  .composite([{ input: logo, gravity: 'centre' }]).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile('public/img/compartilhar-logo.jpg');
