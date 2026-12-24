import subprocess,sys,os,numpy as np
from PIL import Image
out=sys.argv[1]; tmp='/tmp/texraw'; os.makedirs(tmp,exist_ok=True); os.makedirs(out,exist_ok=True)
here=os.path.dirname(os.path.abspath(__file__))
subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',here+'/texgen.c','-o',tmp+'/texgen','-lm'])
print(subprocess.check_output([tmp+'/texgen',tmp]).decode())
for f in sorted(os.listdir(tmp)):
    if not f.endswith('.raw'): continue
    a=np.fromfile(tmp+'/'+f,np.uint8).reshape(1024,1024,6); n=f[:-4]
    Image.fromarray(a[:,:,:3]).save(f'{out}/{n}_a.jpg',quality=84,subsampling=0)
    Image.fromarray(a[:,:,3:]).save(f'{out}/{n}_n.jpg',quality=86,subsampling=0)
