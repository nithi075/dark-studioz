"""Builds a single self-contained preview.html (images + JS + CSS inlined). Run: python3 scripts/build-preview.py"""
import base64, io, os, re, subprocess
from PIL import Image
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
env = dict(os.environ, VITE_PREVIEW="1")
subprocess.run(["npx", "vite", "build", "--outDir", "dist-preview"], cwd=root, env=env, check=True)
d = os.path.join(root, "dist-preview")
html = open(os.path.join(d, "index.html"), encoding="utf8").read()
css = open(os.path.join(d, re.search(r'href="/(assets/[^"]+\.css)"', html).group(1)), encoding="utf8").read()
js = open(os.path.join(d, re.search(r'src="/(assets/[^"]+\.js)"', html).group(1)), encoding="utf8").read()
def uri(name):
    if name.endswith(".png"):
        return "data:image/png;base64," + base64.b64encode(open(os.path.join(root, "public/images", name), "rb").read()).decode()
    im = Image.open(os.path.join(root, "public/images", name)).convert("RGB"); im.thumbnail((1100, 1100))
    b = io.BytesIO(); im.save(b, "JPEG", quality=66, optimize=True, progressive=True)
    return "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()
cache = {}
def inline(text):
    def r(m):
        n = m.group(1); cache.setdefault(n, uri(n)); return cache[n]
    return re.sub(r"/images/([A-Za-z0-9_\-]+\.(?:jpg|png))", r, text)
html = re.sub(r'<script type="module"[^>]*></script>', "", html)
html = re.sub(r'<link rel="(?:stylesheet|modulepreload)"[^>]*(?:assets/)[^>]*>', "", html)
html = html.replace('content="width=device-width, initial-scale=1.0"', 'content="width=device-width, initial-scale=1, viewport-fit=cover"')
html = html.replace("</title>", '</title>\n    <meta name="claude:search" content="Single-page preview of a wedding photography portfolio website for Dark Studioz with animated sections, photo gallery, about, packages and contact pages. Dark green and gold luxury look, similar to a photographer portfolio template." />', 1)
html = html.replace("</head>", "<style>:root{color-scheme:light}html{scroll-padding-top:env(safe-area-inset-top,0px)}.nav{padding-top:calc(1.3rem + env(safe-area-inset-top,0px))}.nav--solid{padding-top:calc(.8rem + env(safe-area-inset-top,0px))}\n" + inline(css) + "</style></head>")
html = html.replace("</body>", '<script type="module">' + inline(js).replace("</script", "<\\/script") + "</script></body>")
out = os.path.join(root, "preview.html"); open(out, "w", encoding="utf8").write(html)
print("preview.html", round(len(html) / 1e6, 2), "MB")
