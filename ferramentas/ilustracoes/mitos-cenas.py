import math,random
GR='<filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .85  0 0 0 -1.4 .85"/></filter><filter id="b30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter><filter id="b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter><filter id="b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>'
def svg(n,w,h,defs,c,g=.16):
    open(n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><defs>{GR}{defs}</defs>{c}<rect width="{w}" height="{h}" filter="url(#grao)" opacity="{g}"/></svg>')
# cabeça de perfil virada para a esquerda, com nuca e pescoço; testa em x~150, nariz x~108
CAB='M196 120C164 156 152 196 150 236C149 250 156 258 154 270C146 294 126 320 113 340C109 350 117 357 131 359C139 360 144 364 142 372C139 380 131 387 127 396C126 403 133 406 141 408C134 412 130 418 132 426C135 434 145 438 145 448C144 460 135 470 138 488C143 512 171 524 203 520C226 517 244 512 252 520C262 552 256 590 236 640L230 700H560C540 640 500 600 492 540C486 490 540 430 556 340C574 220 520 90 400 56C310 32 236 66 196 120Z'
random.seed(7)
def emar(cx,cy,r,n):
    p=[];a=0
    for i in range(n):
        a+=1.9+random.random()*1.5;q=r*(.35+.65*random.random());p.append((cx+q*math.cos(a)*1.12,cy+q*math.sin(a)*.92))
    d=f'M{p[0][0]:.0f} {p[0][1]:.0f}'
    for i in range(1,len(p)-1):
        mx,my=(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2;d+=f'Q{p[i][0]:.0f} {p[i][1]:.0f} {mx:.0f} {my:.0f}'
    return d
NO=emar(352,226,270,44)
def malha(cx,cy,r,cor,foco):
    s='';st=25
    for i in range(-7,8):
        for j in range(-7,8):
            x,y=cx+i*st,cy+j*st
            if math.hypot(i*st/1.12,j*st/.95)>r: continue
            d=math.hypot(x-foco[0],y-foco[1]);R=2.6+7*math.exp(-(d/52)**2)
            s+=f'<circle cx="{x}" cy="{y}" r="{R:.1f}" opacity="{.5+.5*math.exp(-(d/85)**2):.2f}"/>'
    return f'<g fill="{cor}">{s}</g>'
G=lambda i,a,b,x1=150,x2=560,y1=300,y2=300:f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
# 1. duas cabeças
nó=lambda c,w=5:f'<path d="{NO}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
svg('duas',1600,800,G('ca','#3E565A','#132023')+G('cb','#33504C','#132023')+'<linearGradient id="fa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FC7E5B"/><stop offset="1" stop-color="#C9472A"/></linearGradient><linearGradient id="fb" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C1D3BC"/><stop offset="1" stop-color="#5F8570"/></linearGradient>',
f'''<rect width="800" height="800" fill="url(#fa)"/><rect x="800" width="800" height="800" fill="url(#fb)"/>
<g transform="translate(120 100)"><path d="{CAB}" fill="#5E1F16" opacity=".5" filter="url(#b30)" transform="translate(26 20)"/><path d="{CAB}" fill="url(#ca)"/><g opacity=".5" filter="url(#b8)">{nó('#F7C848',9)}</g>{nó('#F9DFA0')}<path d="M300 262C220 300 150 200 60 226S-60 120 -160 150" fill="none" stroke="#F9DFA0" stroke-width="5" stroke-linecap="round"/></g>
<g transform="translate(1480 100) scale(-1 1)"><path d="{CAB}" fill="#1F3A30" opacity=".5" filter="url(#b30)" transform="translate(26 20)"/><path d="{CAB}" fill="url(#cb)"/>{malha(352,232,158,'#F7F6EC',(302,207))}<circle cx="302" cy="207" r="30" fill="#F7C848" opacity=".45" filter="url(#b8)"/><circle cx="302" cy="207" r="11" fill="#F7C848"/></g>''')
# 2. as duas coisas na mesma cabeça
svg('juntas',1600,900,G('ca','#3A3A3E','#101A1D')+'<radialGradient id="l" gradientUnits="userSpaceOnUse" cx="1060" cy="380" r="820"><stop offset="0" stop-color="#8F78A8"/><stop offset=".5" stop-color="#5A4A72"/><stop offset="1" stop-color="#2C2A42"/></radialGradient>',
f'''<rect width="1600" height="900" fill="url(#l)"/><g transform="translate(640 80) scale(1.17)"><path d="{CAB}" fill="#17142A" opacity=".6" filter="url(#b30)" transform="translate(30 24)"/><path d="{CAB}" fill="url(#ca)"/>{malha(352,232,158,'#C1D3BC',(452,232))}<g transform="translate(20 40) scale(.68)"><g opacity=".55" filter="url(#b8)">{nó('#FC7E5B',12)}</g>{nó('#FC9A7C',6)}</g></g>''')
# 3. a mesa em ordem e a sombra carregando a pedra
S='#17262A'
svg('sombra',1600,1120,'<radialGradient id="p" gradientUnits="userSpaceOnUse" cx="560" cy="680" r="1150"><stop offset="0" stop-color="#FBE3AE"/><stop offset=".4" stop-color="#EDA978"/><stop offset=".8" stop-color="#A9563F"/><stop offset="1" stop-color="#6A3230"/></radialGradient><linearGradient id="sm" gradientUnits="userSpaceOnUse" x1="800" y1="200" x2="1400" y2="900"><stop offset="0" stop-color="#4A2428"/><stop offset="1" stop-color="#74372F"/></linearGradient><linearGradient id="co" gradientUnits="userSpaceOnUse" x1="560" y1="0" x2="760" y2="0"><stop offset="0" stop-color="#5B8CA8"/><stop offset="1" stop-color="#23383D"/></linearGradient><linearGradient id="pl" gradientUnits="userSpaceOnUse" x1="575" y1="0" x2="660" y2="0"><stop offset="0" stop-color="#FFD9A8"/><stop offset="1" stop-color="#A8573F"/></linearGradient>',
f'''<rect width="1600" height="1120" fill="url(#p)"/><g transform="translate(0 120)">
<g filter="url(#b3)" fill="url(#sm)" opacity=".9"><path d="M770 320L846 150L1040 62L1290 84L1430 200L1452 330L1330 404L1010 420L830 396Z"/><path d="M1000 470C1010 436 1050 420 1086 432C1116 444 1124 480 1108 508C1180 510 1262 560 1290 660C1312 740 1310 830 1320 850H960C980 780 1000 720 990 660C940 640 890 600 880 540C872 490 876 440 886 396L930 398C924 450 930 500 950 530C966 552 990 562 1010 566C1000 540 994 500 1000 470Z"/><path d="M1210 560C1250 520 1262 460 1258 400L1306 398C1318 480 1310 560 1270 630Z"/></g>
<path d="M846 150L1040 62L1100 190L920 250ZM1100 190L1290 84L1430 200L1230 270Z" fill="#8A4436" opacity=".35" filter="url(#b3)"/>
<rect y="850" width="1600" height="150" fill="#3A2226"/><rect y="850" width="1600" height="6" fill="#C9724F" opacity=".6"/>
<!-- cadeira e pessoa -->
<path d="M700 640C716 636 728 646 728 660V800H690Z" fill="#101A1D"/><path d="M588 792H738V812H588ZM656 812H674V930H656ZM610 930H720V944H610Z" fill="#101A1D"/>
<path d="M590 800C540 800 500 796 470 790L462 920H424L432 770C436 748 452 742 480 744L640 752L716 760V800Z" fill="#1B2A2D"/><path d="M404 916H466V940H384C384 926 392 918 404 916Z" fill="#0E1719"/>
<path d="M618 520C680 516 722 556 726 640L728 790H602C610 700 588 600 618 520Z" fill="url(#co)"/><path d="M628 548C606 600 580 640 540 656L456 664V690L556 694C620 690 662 640 672 590Z" fill="#6FA0BB"/><path d="M628 548C606 600 580 640 540 656" stroke="#A9CBDD" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M460 664C440 660 424 664 412 674C424 688 444 692 460 690Z" fill="#FFD9A8"/>
<path d="M616 470H664V530C650 548 626 546 614 530Z" fill="#8A483C"/><path d="M612 380C594 392 588 410 586 428C580 440 570 450 572 456C574 460 582 460 584 464C582 474 584 482 590 490C602 500 632 500 648 488L672 440L660 380Z" fill="url(#pl)"/><path d="M606 392C612 356 660 344 692 368C722 392 720 440 700 470C690 490 668 500 660 486C652 466 652 440 640 424C626 414 612 408 606 392Z" fill="#17262A"/><circle cx="706" cy="374" r="24" fill="#17262A"/><ellipse cx="598" cy="431" rx="3.6" ry="5.4" fill="#2A1A1D"/><path d="M588 414C595 409 604 409 612 413" stroke="#3A2226" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M584 474C590 477 596 477 601 474" stroke="#8E3F35" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<!-- mesa em ordem -->
<rect x="120" y="694" width="460" height="18" rx="4" fill="#7A4230"/><rect x="120" y="694" width="460" height="5" rx="2" fill="#FFD9A8" opacity=".7"/><path d="M146 712H164L158 944H146ZM540 712H556V944H546Z" fill="#4A2A28"/>
<path d="M330 690L300 590H308L340 686H424V694H330Z" fill="#17262A"/><path d="M308 592L340 686" stroke="#FFF6DE" stroke-width="5"/>
<g><rect x="164" y="672" width="96" height="11" fill="#F7F6EC"/><rect x="164" y="683" width="96" height="11" fill="#FC7E5B"/><rect x="170" y="661" width="84" height="11" fill="#5F8570"/></g>
<path d="M210 661V470L280 420" fill="none" stroke="#17262A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M262 392L330 440L296 476L232 440Z" fill="#17262A"/><ellipse cx="312" cy="462" rx="28" ry="12" transform="rotate(-46 312 462)" fill="#FFF6DE"/><circle cx="330" cy="490" r="120" fill="#FFF1C9" opacity=".5" filter="url(#b30)"/></g>''')
# 4. a porta aberta
svg('porta',1600,900,'<radialGradient id="p" gradientUnits="userSpaceOnUse" cx="1010" cy="440" r="900"><stop offset="0" stop-color="#4A5E5C"/><stop offset=".35" stop-color="#2F464A"/><stop offset="1" stop-color="#152124"/></radialGradient><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9B5"/><stop offset=".6" stop-color="#F9C98F"/><stop offset="1" stop-color="#F2926B"/></linearGradient><linearGradient id="ch" gradientUnits="userSpaceOnUse" x1="980" y1="690" x2="620" y2="900"><stop offset="0" stop-color="#F9C98F"/><stop offset="1" stop-color="#C9604A" stop-opacity=".15"/></linearGradient><linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#101A1D"/><stop offset=".72" stop-color="#1D2C30"/><stop offset=".9" stop-color="#7A4A38"/><stop offset="1" stop-color="#FFD9A0"/></linearGradient><linearGradient id="pt" gradientUnits="userSpaceOnUse" x1="1130" y1="0" x2="1290" y2="0"><stop offset="0" stop-color="#C98A5E"/><stop offset="1" stop-color="#6A4030"/></linearGradient>',
'''<rect width="1600" height="900" fill="url(#p)"/><path d="M0 690H1600V900H0Z" fill="#111C1F"/><path d="M0 690H1600" stroke="#3E565A" stroke-width="3" opacity=".6"/>
<rect x="890" y="160" width="250" height="530" fill="#FFD9A0" opacity=".5" filter="url(#b30)"/><path d="M880 150H1150V690H880Z" fill="#8A5A3C"/><rect x="896" y="166" width="238" height="524" fill="url(#v)"/>
<path d="M896 690H1134L960 900H420Z" fill="url(#ch)"/>
<path d="M1134 166L1300 110V790L1134 690Z" fill="url(#pt)"/><path d="M1134 166L1140 164V694L1134 690Z" fill="#FFE3BD"/><circle cx="1272" cy="452" r="10" fill="#F7C848"/><path d="M1176 214L1258 188V400L1176 406ZM1176 452L1258 458V700L1176 654Z" fill="none" stroke="#5A3426" stroke-width="4" opacity=".7"/>
<path d="M896 540C930 520 980 520 1010 540V690H896Z" fill="#F2B27E" opacity=".7"/><path d="M914 690V600C914 580 926 570 946 570H990C1010 570 1020 580 1020 600V690Z" fill="#D9694F" opacity=".75"/><path d="M1070 690V500M1070 500C1050 470 1040 440 1050 410C1074 430 1080 460 1070 500ZM1070 540C1090 510 1110 490 1128 486C1128 516 1106 540 1070 552Z" fill="#7F9F8A" stroke="#7F9F8A" stroke-width="5" opacity=".7"/>
<!-- quem chega -->
<path d="M720 872L830 876L640 900H480Z" fill="#0A1214" opacity=".85" filter="url(#b8)"/>
<g fill="url(#br)"><path d="M738 862C726 864 716 872 716 880H764V850Z"/><path d="M806 862C800 868 798 878 800 884H850C850 872 842 866 836 858Z"/></g>
<path d="M738 868C732 780 728 700 738 620L842 620C848 710 842 790 840 870H802L790 700L766 868Z" fill="url(#br)"/>
<path d="M726 466C716 530 706 600 716 664C720 676 734 676 736 664L748 520Z" fill="#142023"/>
<path d="M724 480C730 444 752 430 776 424H806C834 430 852 446 856 482C864 540 866 600 862 660C862 674 846 676 844 664L842 640C812 650 762 650 736 640Z" fill="url(#br)"/>
<path d="M776 396H806V432C796 438 786 438 776 432Z" fill="#4A2F2C"/><path d="M752 372C748 330 766 304 794 304C822 304 838 328 834 366C832 392 826 412 812 420C796 426 774 424 762 414C754 404 753 388 752 372Z" fill="url(#br)"/>''')
