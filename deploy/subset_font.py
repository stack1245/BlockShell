from pathlib import Path
from fontTools import subset

site = Path(__file__).resolve().parents[1] / "site"
assets = site / "assets"
options = subset.Options()
options.flavor = "woff2"
options.name_IDs += [13, 14]
font = subset.load_font(assets / "PretendardVariable.woff2", options)
text = "".join((site / file).read_text(encoding="utf-8") for file in ("index.html", "app.js", "style.css"))
chars = set(range(32, 127)) | set(map(ord, text))
sub = subset.Subsetter(options)
sub.populate(unicodes=chars)
sub.subset(font)
# Give the derivative its own family and PostScript names under the OFL.
for entry in font["name"].names:
    if entry.nameID in (1, 3, 4, 6, 16, 21, 25):
        entry.string = "BlockShellSans".encode(entry.getEncoding())
subset.save_font(font, assets / "blockshell-sans.woff2", options)
