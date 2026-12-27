# Coupe les silences inutiles d'une réplique (début, fin, et milieu si demandé) et décale l'horodatage des caractères.
# usage : trim.py id [maxmid]   (depuis video/)
import json,subprocess,re,sys,os
i=sys.argv[1]; maxmid=float(sys.argv[2]) if len(sys.argv)>2 else 99
f=f"assets/vo/{i}.mp3"; j=f"assets/vo/{i}.json"
e=subprocess.run(["ffmpeg","-hide_banner","-i",f,"-af","silencedetect=n=-40dB:d=0.25","-f","null","-"],capture_output=True,text=True).stderr
m=re.search(r"Duration: (\d+):(\d+):([\d.]+)",e); dur=int(m.group(2))*60+float(m.group(3))
st=[float(x) for x in re.findall(r"silence_start: (-?[\d.]+)",e)]; en=[float(x) for x in re.findall(r"silence_end: (-?[\d.]+)",e)]
if len(en)<len(st): en.append(dur)
cuts=[]  # (a,b) à retirer
for a,b in zip(st,en):
    a=max(0,a)
    if a<=0.03 and b-a>0.12: cuts.append((0,b-0.06))
    elif b>=dur-0.06 and b-a>0.2: cuts.append((a+0.14,dur))
    elif b-a>maxmid: 
        k=(b-a)-0.45; cuts.append((a+0.2,a+0.2+k))
if not cuts: print(i,"rien à couper"); sys.exit()
keep=[]; p=0
for a,b in cuts:
    if a>p: keep.append((p,a))
    p=b
if p<dur: keep.append((p,dur))
flt=";".join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-0.015:.3f}:d=0.015[s{k}]" for k,(a,b) in enumerate(keep))+";"+"".join(f"[s{k}]" for k in range(len(keep)))+f"concat=n={len(keep)}:v=0:a=1[o]"
subprocess.run(["ffmpeg","-loglevel","error","-y","-i",f,"-filter_complex",flt,"-map","[o]","-b:a","128k",f+".t.mp3"],check=True)
os.replace(f+".t.mp3",f)
al=json.load(open(j))
def sh(t):
    d=0
    for a,b in cuts:
        if t>=b: d+=b-a
        elif t>a: d+=t-a
    return max(0,t-d)
al["character_start_times_seconds"]=[sh(t) for t in al["character_start_times_seconds"]]
al["character_end_times_seconds"]=[sh(t) for t in al["character_end_times_seconds"]]
json.dump(al,open(j,"w"))
print(i,f"{dur:.2f}s →",f"{dur-sum(b-a for a,b in cuts):.2f}s", [(round(a,2),round(b,2)) for a,b in cuts])
