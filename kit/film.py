import sys,base64,subprocess,os,json
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');os.chdir(os.path.join(R,'work'))
from playwright.sync_api import sync_playwright
S=json.load(open('timeline.json'))['cuts'];mode=sys.argv[1]
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page();g.goto('file://'+os.path.abspath('../kit/page.html'))
    g.evaluate("Promise.all(['900 50px C','700 50px C'].map(f=>document.fonts.load(f,'سabc')))")
    G=lambda t:base64.b64decode(g.evaluate('t=>grab(t)',t))
    if mode=='still':
        for i,t in enumerate(map(float,sys.argv[2:])):open(f'st{i:02}.jpg','wb').write(G(t))
    else:
        for k in map(int,sys.argv[2:]):
            a,z=round(S[k]*30),round(S[k+1]*30)
            f=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=in_range=pc:out_range=tv,format=yuv420p -c:v libx264 -crf 18 -preset veryfast part{k}.tmp.mp4',shell=True,stdin=subprocess.PIPE)
            for n in range(a,z):f.stdin.write(G(n/30))
            f.stdin.close();assert f.wait()==0;os.rename(f'part{k}.tmp.mp4',f'part{k}.mp4')
