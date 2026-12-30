# Corta e comprime as cenas renderizadas em /tmp/w/il para public/blog. Rodar da raiz do projeto.
from PIL import Image
o=lambda f:Image.open(f'/tmp/w/il/{f}.png').convert('RGB'); D='public/blog/mitos/'
H=lambda f:o(f).crop((0,0,1600,900))
def s(im,n,q=84): im.save(n+'.webp',quality=q,method=6)
s(H('noite'),D+'noite');s(H('noite').crop((700,30,1520,870)).resize((820,840)),D+'noite-cel')
s(H('juntas'),D+'juntas');s(H('juntas').crop((700,0,1500,900)),D+'juntas-cel')
s(H('porta'),D+'porta');s(H('porta').crop((560,60,1400,900)),D+'porta-cel')
H('noite').crop((0,40,1600,880)).resize((1200,630)).save('public/blog/mitos-tdah-tea.jpg',quality=86)
# a sombra sai de larga-mitos.mjs, 1826 x 1130, na pasta larga/
l=Image.open('/tmp/w/il/larga/sombra.png').convert('RGB');s(l,D+'sombra');
# no celular, a cena ocupa o bloco inteiro, com a parede atrás do título: larga-mitos.mjs <pasta> "50 -1780 1430 2860", na pasta alta/
l=Image.open('/tmp/w/il/alta/sombra.png').convert('RGB');s(l.resize((1144,2288),Image.LANCZOS),D+'sombra-cel',82)
C='public/blog/capas/'
m=Image.new('RGB',(1280,800));m.paste(o('tdah').crop((66,0,706,800)),(0,0));m.paste(o('tea').crop((94,0,734,800)),(640,0))
for f in ['mitos-tdah-tea','ciclo-emocional','viver-com-tdah','terapia-do-esquema','altas-habilidades','procrastinar','tea-adultos','burnout']:
    g=m if f=='mitos-tdah-tea' else o(f+'-g')
    s(g if g.width==1280 else g.resize((1280,800),Image.LANCZOS),C+f,91);s(g.resize((720,450),Image.LANCZOS),C+f+'-720',91)
    if f!='mitos-tdah-tea': g.resize((1200,750),Image.LANCZOS).crop((0,60,1200,690)).save(f'public/blog/{f}.jpg',quality=86)
