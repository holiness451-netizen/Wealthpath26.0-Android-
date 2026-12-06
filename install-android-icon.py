from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[1]
source=root/'resources'/'icon.png'
res=root/'android'/'app'/'src'/'main'/'res'
if not source.exists() or not res.exists():
    raise SystemExit('Icon source or generated Android res folder is missing.')
img=Image.open(source).convert('RGBA')
for folder,size in [('mipmap-mdpi',48),('mipmap-hdpi',72),('mipmap-xhdpi',96),('mipmap-xxhdpi',144),('mipmap-xxxhdpi',192)]:
    target=res/folder
    target.mkdir(parents=True,exist_ok=True)
    icon=img.resize((size,size),Image.Resampling.LANCZOS)
    icon.save(target/'ic_launcher.png')
    icon.save(target/'ic_launcher_round.png')
print('Installed WEALTHPATH launcher icons into Android mipmap resources.')
