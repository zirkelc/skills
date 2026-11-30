"""
Puts the preview videos and posters into a review page as data URLs, so that a viewer that cannot load local files
still plays them. In the template, write each video as <video src="previews/NAME.mp4" poster="previews/NAME-poster.jpg">.

Usage: python3 -I build-page.py <template.html> <out.html>
The previews folder is next to the template.
"""
import base64
import pathlib
import re
import sys

template = pathlib.Path(sys.argv[1]).resolve()
out = pathlib.Path(sys.argv[2])
root = template.parent


def data_url(path, mime):
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


def replace(match):
    video, poster = match.group(1), match.group(2)
    return f'src="{data_url(root / video, "video/mp4")}" poster="{data_url(root / poster, "image/jpeg")}"'


html = template.read_text()
html, count = re.subn(r'src="(previews/[^"]+\.mp4)" poster="(previews/[^"]+\.jpg)"', replace, html)
out.write_text(html)
print(f"{out}: {count} videos, {out.stat().st_size / 1_000_000:.1f} MB")
