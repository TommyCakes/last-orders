from PIL import Image
import glob
import os
P=os.path.abspath(os.environ.get('PACKS','../packs'))+'/'  # the original art packs, which are not in this repo
CAST=dict(local='archer_0',bard='naga_0',wolf='hell_hound_0',vamp='vampire_0',ghost='ghost_1',dwarf='dwarf_0',cat='gremlin_0',gamb='mage_0',ogre='troll_1',skel='skeleton_0',gossip='cyclop_0',pirate='pit_fiend_1',dig='peasant_0',bounc='troll_0',witch='shaman_0',strange='hunter_0',priest='monk_0',druid='druid_1')
SW=dict(cat={'bb7547':'59c135','71413b':'24523b','dba463':'9cdb43'},bounc={'ba756a':'5d8a43','8e5252':'34582f','e9b5a3':'8fb85a','5b3138':'1f3324'})
def rgb(h):return tuple(int(h[i:i+2],16) for i in(0,2,4))
def swap(im,k):
    m={rgb(a):rgb(b) for a,b in SW.get(k,{}).items()}
    if m:
        px=im.load()
        for y in range(im.height):
            for x in range(im.width):
                c=px[x,y]
                if c[3] and c[:3] in m:px[x,y]=m[c[:3]]+(255,)
    return im
def port(k):
    return swap(Image.open(glob.glob(P+f'creature/**/icon_{CAST[k]}_32x32.png',recursive=True)[0]).convert('RGBA'),k)
def sheet(k):
    n=CAST[k][:-2];d=glob.glob(P+f'creature/**/icon_{CAST[k]}_32x32.png',recursive=True)[0].rsplit('/',1)[0]
    return swap(Image.open(glob.glob(d+'/sprite_sheet*')[0]).convert('RGBA'),k)
