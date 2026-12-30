# Rebuilds art/*.png and art/atlas.json from the original packs. Needs Pillow, and PACKS=/path/to/packs
import os
HERE=os.path.dirname(os.path.abspath(__file__))
# builds the sprite atlases from the art packs: a.png (guests 32x32), i.png (16x16 icons), and the CSS frames
from cast import *
os.chdir(os.path.join(HERE,'..','art'))
from PIL import Image,ImageDraw,ImageFilter
import json,base64,io,glob
A=P+'adventure/LAS Adventure Pack (1.0)/';T=Image.open(A+'Tileset/Tileset.png').convert('RGBA');I=Image.open(A+'Item/Items.png').convert('RGBA')
K=P+'icon/IconPack 1.0/AllItems/';M=Image.open(K+'Miscellaneous/Artifact/ArtifactOutline.png').convert('RGBA')
tile=lambda x,y,w=1,h=1:T.crop((x*16,y*16,(x+w)*16,(y+h)*16));item=lambda x,y:I.crop((x*16,y*16,x*16+16,y*16+16));mis=lambda x,y:M.crop((x*16,y*16,x*16+16,y*16+16))
INK=(28,15,20,255)
def outline(im):
    o=im.copy();p=im.load();q=o.load();W,H=im.size
    for y in range(H):
        for x in range(W):
            if p[x,y][3]==0 and any(0<=x+a<W and 0<=y+b<H and p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=INK
    return o
names=list(CAST);a=Image.new('RGBA',(32*6,32*4))
def witch():
    im=port('witch');d=ImageDraw.Draw(im);c=dict(k='#1c0f14',p='#5a2c78',q='#7d3f9e',y='#f7c95c')
    # a proper hat over the headband
    d.rectangle((3,8,26,10),fill=c['k']);d.rectangle((4,8,25,9),fill=c['p']);d.line((5,8,24,8),fill=c['q'])
    for i,(l,r) in enumerate([(9,21),(9,20),(10,20),(10,19),(11,18),(12,18),(13,18),(15,20)]):
        y=7-i;d.line((l,y,r,y),fill=c['k']);d.line((l+1,y,r-1,y),fill=c['p']);d.point((l+1,y),fill=c['q'])
    d.line((10,6,19,6),fill=c['y']);d.line((10,7,20,7),fill=c['y']);return im
for i,k in enumerate(names):
    im=witch() if k=='witch' else port(k);a.paste(outline(im),(i%6*32,i//6*32))
# the sleeping drinker: a traveller with his eyes shut
dr=swap(Image.open(glob.glob(P+'creature/**/icon_swordsman_0_32x32.png',recursive=True)[0]).convert('RGBA'),'')
d=ImageDraw.Draw(dr)
p=dr.load()
for y in range(11,17):
    for x in range(11,24):
        if p[x,y][3] and sum(p[x,y][:3])<200 or p[x,y][:3]==(255,255,255):p[x,y]=(250,214,184,255)
for x0 in(12,19):d.line((x0,14,x0+3,14),fill=(66,36,51))
a.paste(outline(dr),(0,96));names.append('drunk');a.save('a.png')
# icons
ic={'bone':item(7,1),'bell':item(3,3),'tools':item(0,4),'cushion':item(7,2),'glove':mis(9,4),'mats':item(7,0),'clock':mis(4,2),'shaker':item(0,1),'jar':mis(7,4),'coals':mis(2,3),'moon':mis(0,3),'skull':item(1,4),'coins':item(1,2),'wheels':item(6,3),'cup':item(7,2),'p_juke':item(0,2),'p_fire':tile(0,45),'sign':tile(4,68),'inn':tile(5,68),'lute':mis(8,9),'chest':item(6,2)}
for i in range(4):ic['fire%d'%i]=tile(i,45);ic['hearth%d'%i]=tile(i,67,1,2)
def sh(f,x,y):return Image.open(K+f).convert('RGBA').crop((x*16,y*16,x*16+16,y*16+16))
ic['boot']=sh('Feet/FeetOutline.png',9,1);ic['cloak']=sh('Cape/CapeOutline.png',1,0)
chair={'cl':tile(8,67),'cf':tile(9,67),'cb':tile(10,67),'cr':tile(11,67)};ic.update(chair)
ic.update(plank=tile(7,63),table=tile(8,66),round=tile(9,66),shelf0=tile(1,63,1,2),shelf1=tile(2,63,1,2),shelf2=tile(3,63,1,2),drawer=tile(4,63,1,2),plant=tile(4,65,1,2),stump=tile(4,67),brick=tile(10,64),window=tile(10,65),grave=T.crop((13*16,3*16,14*16,4*16)))
# drinks, food, candle, calendar and star
FD=P+'food/FreePixelFood/Assets/FreePixelFood/Sprite/Food/';BR=P+'beers/Beers/';XM=P+'xmas/HAS Christmas special pack (v.1.2)/icons/icon_xmas_'
one=lambda f:Image.open(f).convert('RGBA');food=lambda n:one(FD+n+'.png');beer=lambda n:outline(one(BR+n+'.png'));xm=lambda n:one(XM+n+'_outline_16x16.png')
def shift(im,f):
    im=im.copy();p=im.load()
    for y in range(im.height):
        for x in range(im.width):
            if p[x,y][3]:p[x,y]=tuple(max(0,min(255,int(v))) for v in f(*p[x,y][:3]))+(p[x,y][3],)
    return im
def twin():
    g=one(BR+'Pilsner.png');g=g.crop(g.getbbox());w=Image.new('RGBA',(16,16));w.paste(g,(0,0),g);h=one(BR+'Bock.png');h=h.crop(h.getbbox());w.paste(h,(16-h.width,16-h.height),h);return outline(w)
gold=lambda r,g,b:(r,g,b) if r<60 else (min(255,r*1.12+14),g*.94,b*.28)
green=lambda r,g,b:(r,g,b) if max(r,g,b)<70 else (g*.75,r*.98,b*.7)
ic.update(stout=beer('Stout'),lager=beer('IPA'),cider=beer('Cream Ale'),bitter=beer('Nut Brown Ale'),porter=beer('Porter'),twin=twin(),absinthe=shift(food('Whiskey'),green),shine=food('Moonshine'),mug=food('Beer'),stein=food('Stein'),garlic=food('Bread'),mats=food('Chicken'),candle=xm('candle_3'),day=xm('calendar_1'),star=shift(xm('tree_star_0'),gold))
# barrels, bottles and cobbles from the alchemist's lab
LB=one(P+'lab/Tileset/AlchemistLabTileset.png');lt=lambda x,y:LB.crop((x*16,y*16,x*16+16,y*16+16));ic.update(barrel=lt(10,5),barrel2=lt(11,5),bottles=lt(11,9),cobble=lt(17,9))
# a chair nobody can use: dulled, a leg gone, two boards nailed across it
def busted():
    c=shift(ic['cf'],lambda r,g,b:(r*.6,g*.6,b*.66));p=c.load()
    for y in range(12,16):
        for x in range(0,8):p[x,y]=(0,0,0,0)
    d=ImageDraw.Draw(c)
    for a,b in(((2,3),(13,13)),((13,3),(2,13))):
        d.line((a,b),fill=INK,width=4)
    for a,b in(((2,3),(13,13)),((13,3),(2,13))):
        d.line((a,b),fill=(199,176,139),width=2)
    for x,y in((3,4),(12,4),(3,12),(12,12)):p[x,y]=(90,78,68,255)
    return c
ic['busted']=busted();ic['tools']=outline(Image.open(P+'ui/HAS UI/Icons/_Icons.png').convert('RGBA').crop((64,32,80,48)))
pos={};im=Image.new('RGBA',(256,160));x=y=0
for k,v in ic.items():
    if v.height>16:continue
    im.paste(v,(x,y));pos[k]=[x,y,16,16];x+=16
    if x>=256:x=0;y+=16
if x: x=0;y+=16
for k,v in ic.items():
    if v.height>16:im.paste(v,(x,y));pos[k]=[x,y,16,32];x+=16
im.save('i.png');print(y+32)
json.dump({'g':names,'i':pos},open('atlas.json','w'))
# onlookers for the back bar (Hero Pack, 16x16), and small walkers for the title screen (4 idle frames each)
H=P+'hero/HAS Hero Pack/';crowd=['Castle/M9','Tower/F4','Rampart/M6','Castle/F1','Stronghold/M4','Tower/M7','Castle/M4','Stronghold/F7','Rampart/F1','Inferno/F5','Castle/M8','Tower/F10','Rampart/M10','Castle/F9','Stronghold/M10','Tower/M3']
h=Image.new('RGBA',(256,16))
for n,c in enumerate(crowd):
    t,g=c.split('/');h.paste(Image.open(f"{H}{t}/{'Female' if g[0]=='F' else 'Male'}/Icons/{t}Icon{'Female' if g[0]=='F' else 'Male'}_{g[1:]}.png").convert('RGBA').resize((16,16),0),(n*16,0))
h.save('h.png')
walk=['local','dwarf','vamp','gossip','priest','wolf','skel','witch'];m=Image.new('RGBA',(64,24*len(walk)))
for n,k in enumerate(walk):
    q=sheet(k);hh=q.height//(q.height//16);row=16
    # tall sheets are 24 high a row in this pack when the figure needs it
    row={'vamp':16,'witch':16}.get(k,16);m.paste(q.crop((0,0,64,row)),(0,n*24+24-row))
m.save('m_.png')
# title screen: red roof from one house, door and windows from another
f=Image.new('RGBA',(80,65));f.paste(T.crop((80,560,160,608)),(0,0));f.paste(T.crop((80,656,160,673)),(0,48));f.save('f.png')
# trees and a signpost
t=Image.new('RGBA',(64,32));t.paste(T.crop((256,0,288,32)),(0,0));t.paste(T.crop((240,32,256,48)),(32,16));t.paste(T.crop((256,32,272,48)),(48,16));t.save('t_.png')
W=Image.open(P+'ui/HAS UI/Windows/_sheet_window.png').convert('RGBA')
def frame(n,rec=None,k=3):
    x=W.crop((0,(n-1)*64,48,(n-1)*64+48));p=x.load()
    for j in range(48):
        for i in range(48):
            if p[i,j][3] and rec:
                q='%02x%02x%02x'%p[i,j][:3]
                if q in rec:p[i,j]=rgb(rec[q])+(255,)
    # a 9-slice only needs its corners and a stretch of edge
    return x.resize((48*k,48*k),0)
frame(8).save('w_dark.png');frame(18).save('w_parch.png');frame(1).save('w_wood.png')
frame(10,{'bb7547':'f9c22b','71413b':'c5601f','dba463':'ffe27a','5b3138':'7a3045'}).save('w_gold.png')
