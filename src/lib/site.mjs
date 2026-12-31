// Tudo o que o buscador lê e o visitante não vê: títulos, descrições e dados da clínica.
export const SITE = 'https://www.interfacespsi.com.br';
export const PAGINAS = {
  index: { rota: '/', nome: 'Início',
    titulo: 'Interfaces | Clínica de Psicologia e Psiquiatria em Porto Alegre',
    descricao: 'Psicoterapia, avaliação neuropsicológica e psiquiatria com quem escuta primeiro. Atendimento online e presencial no Menino Deus, em Porto Alegre.' },
  servicos: { rota: '/servicos', nome: 'Serviços',
    titulo: 'Psicoterapia, avaliação neuropsicológica e psiquiatria | Interfaces',
    descricao: 'Conheça os serviços da Interfaces: psicoterapia, avaliação neuropsicológica, psiquiatria, tutoria e Centro de TDAH Adulto. A gente ajuda você a escolher.' },
  psicoterapia: { rota: '/psicoterapia', nome: 'Psicoterapia', servico: 'Psicoterapia',
    titulo: 'Psicoterapia em Porto Alegre e online | Interfaces',
    descricao: 'Psicoterapia com a terapia cognitivo-comportamental, em Porto Alegre ou online. Entenda por que certas situações se repetem e teste outros jeitos no dia a dia.' },
  tutoria: { rota: '/tutoria-tdah', nome: 'Tutoria', servico: 'Tutoria para habilidades funcionais',
    titulo: 'Tutoria e organização para TDAH | Interfaces',
    descricao: 'Apoio prático para organizar a rotina com TDAH, também chamado de coaching ou mentoria. Você e o tutor dividem o que é grande em passos que cabem na semana. Em Porto Alegre ou online.' },
  'avaliacao-neuropsicologica': { rota: '/avaliacao-neuropsicologica', nome: 'Avaliação neuropsicológica', servico: 'Avaliação neuropsicológica',
    titulo: 'Avaliação neuropsicológica em Porto Alegre e online | Interfaces',
    descricao: 'Como funciona a avaliação neuropsicológica: entrevistas, testes de atenção, memória e mais, laudo e devolutiva. Para suspeita de TDAH, autismo e altas habilidades.' },
  'centro-tdah-adulto': { rota: '/centrodetdahadulto', nome: 'Centro de TDAH Adulto', servico: 'Atendimento de TDAH em adultos',
    titulo: 'TDAH adulto em Porto Alegre e online | Centro de TDAH Adulto (CTA)',
    descricao: 'Avaliação, psiquiatra, psicoterapia e tutoria para TDAH em adultos, com uma equipe que trabalha junta. Online para todo o Brasil ou em Porto Alegre.' },
  psiquiatria: { rota: '/psiquiatria', nome: 'Psiquiatria', servico: 'Consulta com psiquiatra',
    titulo: 'Psiquiatra em Porto Alegre e online | Interfaces',
    descricao: 'Será que é caso de psiquiatra? Entenda como são a avaliação psiquiátrica e o acompanhamento, com ou sem medicação. Atendimento em Porto Alegre e online.' },
  equipe: { rota: '/equipe', nome: 'Equipe',
    titulo: 'Equipe de psicólogos, neuropsicólogos e psiquiatra | Interfaces',
    descricao: 'Conheça os psicólogos, neuropsicólogos e a psiquiatra da Interfaces, em Porto Alegre e online: formação, abordagem e como cada um atende.' },
  'quem-somos': { rota: '/quem-somos', nome: 'Quem somos',
    titulo: 'Quem somos | Interfaces Clínica de Psicologia, Porto Alegre',
    descricao: 'A Interfaces é uma clínica multidisciplinar de saúde mental fundada em 2021 pela psicóloga Juliana Amaral Medeiros, em Porto Alegre.' },
  contato: { rota: '/contato', nome: 'Contato',
    titulo: 'Contato e como chegar | Interfaces, Menino Deus, Porto Alegre',
    descricao: 'Fale com a Interfaces pelo WhatsApp (51) 99211-9358 ou veja como chegar: Av. Getúlio Vargas, 1151, salas 1101 e 1102, Menino Deus, Porto Alegre.' },
  'avaliacao-tdah-adultos': { rota: '/avaliacao-tdah-adultos', nome: 'Avaliação de TDAH em adultos',
    titulo: 'Avaliação de TDAH em adultos: como é feita | Interfaces',
    descricao: 'Como se investiga o TDAH em adultos, o que pode ser confundido com ele e quem faz o diagnóstico. Online ou em Porto Alegre.' },
  'avaliacao-autismo-adultos': { rota: '/avaliacao-autismo-adultos', nome: 'Avaliação de autismo em adultos',
    titulo: 'Avaliação de autismo em adultos: como é feita | Interfaces',
    descricao: 'Como se investiga o autismo (TEA) em adultos, por que o diagnóstico pode demorar e para que serve o laudo. Online ou em Porto Alegre.' },
  'como-funciona-avaliacao-neuropsicologica': { rota: '/como-funciona-avaliacao-neuropsicologica', nome: 'Como funciona a avaliação',
    titulo: 'Como funciona a avaliação neuropsicológica, passo a passo | Interfaces',
    descricao: 'Da primeira conversa ao laudo: o que acontece em cada etapa, como são os testes, quanto tempo leva e como se preparar.' },
  'psicologo-neuropsicologo-ou-psiquiatra': { rota: '/psicologo-neuropsicologo-ou-psiquiatra', nome: 'Psicólogo, neuropsicólogo ou psiquiatra',
    titulo: 'Psicólogo, neuropsicólogo ou psiquiatra: quem procurar? | Interfaces',
    descricao: 'A diferença entre psicólogo, neuropsicólogo e psiquiatra, o que cada um faz e por onde começar em cada situação.' },
};
export const CLINICA = {
  '@type': ['MedicalClinic', 'LocalBusiness'], '@id': SITE + '/#clinica',
  name: 'Interfaces Clínica de Psicologia', alternateName: 'Interfaces', url: SITE + '/',
  description: 'Clínica multidisciplinar de saúde mental, com psicoterapia, avaliação neuropsicológica e psiquiatria.',
  logo: SITE + '/img/logo-interfaces.svg', image: SITE + '/img/compartilhar-logo.jpg',
  telephone: '+55 51 99211-9358', foundingDate: '2021', medicalSpecialty: 'https://schema.org/Psychiatric',
  address: { '@type': 'PostalAddress', streetAddress: 'Av. Getúlio Vargas, 1151, salas 1101 e 1102, Menino Deus', addressLocality: 'Porto Alegre', addressRegion: 'RS', postalCode: '90150-005', addressCountry: 'BR' },
  areaServed: [{ '@type': 'City', name: 'Porto Alegre' }, { '@type': 'Country', name: 'Brasil' }],
  hasMap: 'https://www.google.com/maps/place/?q=place_id:ChIJdZVYTXl5GZURefRzbG-agMs',
  founder: { '@id': SITE + '/equipe#juliana-amaral-medeiros' },
  identifier: [{ '@type': 'PropertyValue', propertyID: 'CRP-PJ', value: '07/01533' }, { '@type': 'PropertyValue', propertyID: 'CNES', value: '0741736' }],
  sameAs: ['https://www.instagram.com/interfacespsi/', 'https://www.facebook.com/interfacespsi/', 'https://br.linkedin.com/company/interfacespsi'],
};
export const apelido = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const limpa = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/ ([,.:;?!])/g, '$1').trim();

export function perguntas(html) {
  // <details> das perguntas frequentes que já estão visíveis na página
  return [...html.matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => ({
    '@type': 'Question', name: limpa(m[1]), acceptedAnswer: { '@type': 'Answer', text: limpa(m[2]) } }));
}
export function dados(chave, html, pessoas) {
  const p = PAGINAS[chave], url = SITE + (p.rota === '/' ? '/' : p.rota), g = [CLINICA];
  g.push({ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Interfaces Clínica de Psicologia', inLanguage: 'pt-BR', publisher: { '@id': CLINICA['@id'] } });
  g.push({ '@type': chave === 'contato' ? 'ContactPage' : chave === 'quem-somos' ? 'AboutPage' : 'WebPage', '@id': url + '#pagina', url, name: p.titulo, description: p.descricao, inLanguage: 'pt-BR', isPartOf: { '@id': SITE + '/#site' }, about: { '@id': CLINICA['@id'] } });
  if (chave !== 'index') g.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.nome, item: url }] });
  if (p.servico) g.push({ '@type': 'Service', '@id': url + '#servico', name: p.servico, description: p.descricao, url, provider: { '@id': CLINICA['@id'] }, areaServed: CLINICA.areaServed });
  const f = perguntas(html); if (f.length) g.push({ '@type': 'FAQPage', '@id': url + '#perguntas', mainEntity: f });
  if (pessoas) g.push(...pessoas);
  return { '@context': 'https://schema.org', '@graph': g };
}
