// Largura e altura do arquivo, para o <source> do celular reservar o espaço certo antes de a imagem chegar.
import sharp from 'sharp';
export const medida = async (u) => { const { width, height } = await sharp(process.cwd() + '/public' + u.split('?')[0]).metadata(); return { width, height }; };
