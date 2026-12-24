import subprocess,sys,os,numpy as np
from PIL import Image
here=os.path.dirname(os.path.abspath(__file__)); out,az,el,cov,seed,name=sys.argv[1:7]
subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',here+'/sky.c','-o','/tmp/skygen','-lm'])
subprocess.check_call(['/tmp/skygen','/tmp/sky.f32',az,el,cov,seed])
a=np.fromfile('/tmp/sky.f32',np.float32).reshape(1024,4096,3)[::-1]
print('percentiles',np.percentile(a,[1,50,90,99,99.9]))
R=12.0; e=np.clip(a/R,0,1)**(1/3.0)*255; e+=np.random.default_rng(1).uniform(-.5,.5,e.shape)
Image.fromarray(np.clip(e+.5,0,255).astype(np.uint8)).save(f'{out}/{name}.jpg',quality=90,subsampling=0)
p=1-np.exp(-a*1.1); Image.fromarray((np.clip(p,0,1)**(1/2.2)*255).astype(np.uint8)).resize((2048,512)).save('/tmp/skyprev.jpg')
