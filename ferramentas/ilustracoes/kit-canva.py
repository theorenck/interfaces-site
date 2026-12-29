from pptx import Presentation
from pptx.util import Emu,Pt
from pptx.dml.color import RGBColor
from PIL import Image
import shutil
P=9525;K=Presentation();K.slide_width=1600*P;K.slide_height=900*P;D='/tmp/w/il/';O='/mnt/project-files/ilustracoes/'
def pag(cor='F7F6EC'):
    s=K.slides.add_slide(K.slide_layouts[6]);s.background.fill.solid();s.background.fill.fore_color.rgb=RGBColor.from_string(cor);return s
def tx(s,t,x,y,w,pt,b=False,cor='243336'):
    f=s.shapes.add_textbox(x*P,y*P,w*P,int(pt*2.2)*P).text_frame;f.word_wrap=True;r=f.paragraphs[0].add_run();r.text=t;r.font.size=Pt(pt);r.font.bold=b;r.font.name='Exo 2';r.font.color.rgb=RGBColor.from_string(cor)
def img(s,f,x,y,w,h,nome):
    i=Image.open(f);k=min(w/i.width,h/i.height);a,b=i.width*k,i.height*k
    p=s.shapes.add_picture(f,int((x+(w-a)/2)*P),int((y+(h-b)/2)*P),int(a*P),int(b*P));p.name=nome
s=pag('243336');tx(s,'Ilustrações do blog',110,330,1300,66,cor='F7F6EC');tx(s,'Cenas inteiras, uma por página, e depois os personagens recortados, sem fundo.',114,470,1100,22,cor='F7F6EC')
C=[('noite','mitos-abertura','Abertura dos mitos, em casa à noite'),('sombra','mito-1-sombra','Mito 1, a sombra e a pedra'),('tdah','tdah','TDAH'),('tea','tea','TEA'),('mitos-tdah-tea','capa-mitos','Capa, mitos comuns entre TDAH e TEA'),('juntas','coexistir','TDAH e TEA podem coexistir'),('porta','em-resumo-porta','Em resumo, a porta'),('ciclo-emocional','capa-ciclo-emocional','Capa, ciclo emocional'),('viver-com-tdah','capa-100-abas','Capa, 100 abas abertas'),('terapia-do-esquema','capa-loops','Capa, loops automáticos'),('altas-habilidades','capa-altas-habilidades','Capa, altas habilidades'),('procrastinar','capa-procrastinar','Capa, procrastinação'),('tea-adultos','capa-autismo-adultos','Capa, autismo em adultos'),('burnout','capa-burnout','Capa, burnout')]
for f,n,t in C:
    q=O+'cenas/'+n+'.jpg'
    if f=='mitos-tdah-tea':
        a=Image.open(D+'k-tdah.png').convert('RGB');b=Image.open(D+'k-tea.png').convert('RGB');m=Image.new('RGB',(2560,1600));m.paste(a.crop((132,0,1412,1600)),(0,0));m.paste(b.crop((188,0,1468,1600)),(1280,0))
    else: m=Image.open(D+'k-'+f+'.png').convert('RGB')
    m.save(q,quality=93);s=pag()
    img(s,q,0,0,1600,900,t) if f in('noite','juntas','porta') else img(s,q,430,40,1130,820,t)
    if f not in('noite','juntas','porta'): tx(s,t,40,360,360,24)
R=['mulher-reclinada-celular','mulher-no-computador','mulher-em-pe','sombra-com-pedra','busto-tdah','busto-tea','busto-tdah-e-tea','busto-mulher-ruiva','homem-com-pedra-e-pasta','homem-sentado-celular','rapaz-com-mapa','mulher-com-fone','mulher-caminhando','mulher-exausta-na-mesa','pista-infinita','janela-de-navegador']
for k in range(0,16,4):
    s=pag()
    for j,n in enumerate(R[k:k+4]):
        shutil.copy(f'{D}r-{n}.png',O+'recortes/'+n+'.png');img(s,f'{D}r-{n}.png',50+j*385,70,345,690,n);tx(s,n.replace('-',' ').replace('pe','pé') if n=='mulher-em-pe' else n.replace('-',' '),50+j*385,800,345,15)
K.save(O+'ilustracoes-do-blog.pptx')
