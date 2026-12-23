#!/usr/bin/env python3
"""Force the generated Capacitor iOS target to landscape orientation."""
from pathlib import Path
import plistlib
import sys

plist_path = Path("ios/App/App/Info.plist")
if not plist_path.exists():
    print(f"Info.plist not found: {plist_path}", file=sys.stderr)
    raise SystemExit(1)

with plist_path.open("rb") as file:
    info = plistlib.load(file)

landscape = [
    "UIInterfaceOrientationLandscapeLeft",
    "UIInterfaceOrientationLandscapeRight",
]
info["UISupportedInterfaceOrientations"] = landscape
info["UISupportedInterfaceOrientations~ipad"] = landscape

with plist_path.open("wb") as file:
    plistlib.dump(info, file, fmt=plistlib.FMT_XML, sort_keys=False)

print("Configured iPhone and iPad targets for landscape orientation.")
