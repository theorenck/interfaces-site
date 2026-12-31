// Endereços do site antigo (Wix) -> site novo. Escreva sem acento codificado: o worker
// aceita o endereço com acento, codificado (%C3%A7) e com barra no fim.
const para = (destino, ...origens) => Object.fromEntries(origens.map((o) => [o, destino]));
export const PERMANENTES = {
  ...para('/centrodetdahadulto', '/centro-tdah-adulto'),
  ...para('/equipe', '/quem-faz-a-s-interfaces'),
  ...para('/quem-somos', '/sobre-nós', '/about-1', '/nosso-espaço'),
  ...para('/contato', '/contato-e-localização', '/informações-úteis'),
  ...para('/servicos', '/serviços'),
  ...para('/avaliacao-neuropsicologica', '/avaliação-psicológica-e-neuropsicológica'),
  ...para('/psiquiatria', '/atendimento-psiquiátrico'),
  ...para('/tutoria-tdah', '/tutoria'),
  ...para('/psicoterapia', '/psicoterapia-tcc', '/psicoterapia-presencial', '/psicoterapia-online', '/clínica-online', '/clinica-de-psicologia',
    '/cópia-interfaces-psicoterapia-tcc', '/interfaces-psicoterapia-tcc-google', '/cópia-interfaces-clínica-de-psicol', '/cópia-interfaces-clínica-de-psicol-1', '/lp-backup-v1'),
  ...para('/blog', '/blog/categories/produtividade', '/blog/categories/terapia-do-esquema', '/blog/categories/procrastinação', '/blog/categories/tdah', '/blog/categories/espectro-autista-tea', '/blog/categories/altas-habilidades'),
  ...para('/sitemap-index.xml', '/sitemap.xml'),
  ...para('/img/compartilhar-logo.jpg', '/img/compartilhar.jpg'),
};
// Sem página equivalente por enquanto: temporário, para poder decidir depois.
export const TEMPORARIOS = para('/', '/cursos-e-eventos', '/cursos-palestras-e-workshops', '/grupos', '/atendimento-à-empresas', '/reabilitação-cognitiva-pós-covid-19', '/recursos-terapêuticos',
  '/product-page/vivendo-com-tdah-2ª-edição', '/product-page/seminários-temáticos-inscrição-estudante', '/product-page/seminários-temáticos');
