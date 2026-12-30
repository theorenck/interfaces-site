# Como a sombra é feita

Processo fechado com o Theo em 29 de dezembro de 2026, na cena do mito 1 (`cenas-mitos.mjs`). A versão ilustrada está na página 9.2 do canvas, na prancha "Como a sombra é feita".

A ideia de partida é dele: a sombra é uma pessoa real da cena, em que se aplicam filtros, projeções e distorções sucessivas, tudo em código.

## As cinco etapas

1. **A pessoa.** A mesma da cena, com `pessoa(pose)`, na mesma cadeira. A sombra não é um desenho à parte.
2. **O gesto.** Só os braços mudam. `alcanca` acha o cotovelo, e o antebraço sai dele com inclinação e comprimento próprios. A sombra não tem mãos: a manga entra por baixo da pedra até a ponta redonda sumir. A pedra se prende ao centro do crânio (o círculo da cabeça).
3. **A projeção.** `projeta` parte da posição da lâmpada (`L9`) e da distância da parede (`longe`). No chão a figura se estica até o rodapé e, na parede, cresce por `(luz + distância) / luz`. `VISTA` é a câmera: quando a parede recua, o rodapé sobe e tudo o que está nela encolhe para o ponto de fuga.
4. **A cor.** Tudo vira uma cor só. É aqui que se julga a silhueta: tem que passar luz entre os braços, a cabeça e a pedra.
5. **A luz.** O desfoque cresce com a distância, as facetas da pedra voltam bem fracas e a luz da cena passa por cima.

## Medidas da versão final

| Controle | Valor |
|---|---|
| `angulo` (0 é a lâmpada de frente para ela, 90 é rente à parede) | 45° |
| `distancia` | 65 cm |
| `antebracoInclina` (positivo fecha para dentro) | 6° |
| `antebracoComprimento` | 45 cm |
| `pedraX`, `pedraY` (a partir do centro do crânio) | 0 e 61 cm |
| `pedraEscalaX`, `pedraEscalaY` (1 é o modelo original) | 0,5 e 0,5 |
| `pedraGira` (positivo é no sentido do relógio) | -5,5° |

Na cena, 5 unidades são 1 cm. No desenho da pessoa, 1 unidade são 0,55 cm.

## O que vale para toda sombra

- As partes do corpo só aumentam ou encolhem. Nada afunila nem abre.
- Círculo não deforma, só muda de raio.
- Onde tem fonte de luz, tem sombra, e ela é calculada a partir da posição da luz. A exceção é a pista dos loops, em que a sombra confundia a leitura.
- Tela ilumina em fatia, na direção em que aponta. Não ilumina em volta.
- A silhueta se resolve antes, em uma cor só. Desfoque e luz não consertam silhueta ruim.
- A sombra natural da pose funcionou melhor do que uma segunda pose, inventada para a parede.

## Para repetir em outra cena

1. Usar a pessoa da própria cena e mudar só o gesto.
2. Escolher um ponto fixo do corpo para prender o objeto.
3. Ligar a luz e a parede à projeção.
4. Pôr cada medida em um controle da prancha (`props` em `pranchas.json`), com faixa larga e passo pequeno.
5. O Theo ajusta no olho. Os números finais voltam para os padrões no código (`opcoes.nome ?? valor`).

## Arquivos

- `node cenas-mitos.mjs <pasta>` desenha a cena no quadro da prancha (1600 x 1120).
- `node larga-mitos.mjs <pasta>` desenha a mesma cena com mais parede à esquerda, para o título do artigo caber sem encostar na pedra. É a imagem do post.
- `node canvas.mjs <pasta> pranchas.json` gera as pranchas do canvas.

Os estudos que levaram até aqui saíram do canvas e do código. Se precisar deles, estão no histórico do git até o commit `c865bae`.

## Antes do estilo, o conceito

Decidido com o Theo no mesmo dia: a ideia nasce em desenho livre, em `conceitos.mjs`, sem as regras do personagem. Só depois de escolhida ela é relida no nosso estilo. A primeira tentativa da segunda leva (`cenas-artigos.mjs`) começou pelas regras e ficou sem força.

O que as primeiras ilustrações tinham, e o conceito precisa ter: uma ideia só, escala exagerada, uma luz dominante, muito espaço vazio e silhueta forte.

Na releitura, a pessoa é uma peça só: nenhuma sombra marca a junção de duas partes, como a do pé com a perna.
