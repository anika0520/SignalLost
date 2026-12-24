"""Some hosts won't serve unknown file types to everyone. This writes the .bin files as JSON (one array of
base64 lines) for those hosts; engine/bytes.ts reads either. usage: python3 hosted.py <dist> <out>"""
import base64, json, pathlib, sys

src, out = map(pathlib.Path, sys.argv[1:3])
for f in sorted(src.rglob("*.bin")):
    b, step = f.read_bytes(), 57 * 1024
    p = out / f.relative_to(src).with_suffix(".json")
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text("[\n" + ",\n".join(json.dumps(base64.b64encode(b[i : i + step]).decode()) for i in range(0, len(b), step)) + "\n]\n")
    print(p, p.stat().st_size)
