from pathlib import Path
p=Path('android/app/src/main/AndroidManifest.xml')
if not p.exists():
    raise SystemExit('AndroidManifest.xml not found; run Capacitor add/sync first.')
s=p.read_text(encoding='utf-8')
permission='<uses-permission android:name="android.permission.RECORD_AUDIO" />'
if permission not in s:
    start=s.find('<manifest')
    if start < 0: raise SystemExit('Invalid AndroidManifest.xml: manifest root not found.')
    idx=s.find('>', start)
    if idx < 0: raise SystemExit('Invalid AndroidManifest.xml: manifest root is incomplete.')
    s=s[:idx+1]+'\n    '+permission+s[idx+1:]
    p.write_text(s,encoding='utf-8')
print('Android microphone permission is present.')
