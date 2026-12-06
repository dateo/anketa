#!/usr/bin/env bash
# Renders the PNG files in docs/images/brand/ from their SVG masters with
# headless Chrome (or Chromium), and copies the web icons into
# anketa-ui/public/. Run after scripts/brand/logo.cjs.
#
#   scripts/brand/render.sh [chrome-binary]
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
dir="${root}/docs/images/brand"
pub="${root}/anketa-ui/public"
chrome="${1:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
profile=$(mktemp -d)
trap 'rm -rf "$profile"' EXIT

shot() { # svg png width height
	local page="${profile}/page.html"
	printf '<!doctype html><html><body style="margin:0;background:transparent"><img src="file://%s" style="display:block;width:%spx;height:%spx"></body></html>' \
		"$1" "$3" "$4" >"$page"
	# Chrome may keep running after it has written the screenshot; the timeout ends it.
	timeout 60 "$chrome" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --user-data-dir="$profile/p" \
		--default-background-color=00000000 --window-size="$3,$4" --screenshot="$2" "file://${page}" >/dev/null 2>&1 || true
	[[ -s "$2" ]] || { echo "render failed: $2" >&2; exit 1; }
	echo "  $(basename "$2") ${3}x${4}"
}
size() { python3 -c "import re,sys; m=re.search(r'viewBox=\"0 0 ([\d.]+) ([\d.]+)\"', open(sys.argv[1]).read()); print(m.group(1), m.group(2))" "$1"; }

shot "$dir/anketa-app-icon.svg" "$dir/anketa-app-icon-512.png" 512 512
shot "$dir/anketa-app-icon.svg" "$dir/anketa-app-icon-180.png" 180 180
shot "$dir/anketa-app-icon.svg" "$dir/anketa-favicon-32.png" 32 32
for v in light dark; do
	read -r w h < <(size "$dir/anketa-wordmark-by-dateo-$v.svg")
	H=$(python3 -c "print(round(1200*$h/$w))")
	shot "$dir/anketa-wordmark-by-dateo-$v.svg" "$dir/anketa-wordmark-by-dateo-$v.png" 1200 "$H"
done
shot "$dir/anketa-social-preview.svg" "$dir/anketa-social-preview.png" 1280 640

# The web UI's icons and the wordmark at the top of its dark sidebar.
cp "$dir/anketa-app-icon.svg" "$pub/anketa.svg"
cp "$dir/anketa-app-icon-180.png" "$pub/apple-touch-icon.png"
cp "$dir/anketa-app-icon-512.png" "$pub/anketa-512.png"
cp "$dir/anketa-favicon-32.png" "$pub/favicon-32.png"
cp "$dir/anketa-wordmark-dark.svg" "$pub/anketa-wordmark-dark.svg"
echo "  copied the web icons and the wordmark to anketa-ui/public/"
