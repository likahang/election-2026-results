#!/usr/bin/env python3
"""Project MOI county boundaries to SVG paths for the 2026 results map.

Mainland counties are drawn in true relative position. 連江、金門、澎湖 are
not placed on the main map; their real geometry is exported as compact icon
paths for a single 離島地區 panel (no separate sub-island labels or nudging).
"""
import json, math
from pathlib import Path

SRC = Path("/workspace/election-2026-results/assets/map/county-moi-1140318.geojson")
OUT_SVG = Path("/workspace/election-2026-results/assets/map/taiwan-counties.svg")
OUT_JSON = Path("/workspace/election-2026-results/assets/map/paths.json")

# Far-flung islands omitted from the mainland map (they blow out the bbox).
EXCLUDE_CENTROIDS = [
    (116.726, 20.704, "高雄市東沙島"),
    (123.475, 25.742, "宜蘭縣釣魚臺"),
]

OFFSHORE = {
    "09007": "連江縣",
    "09020": "金門縣",
    "10016": "澎湖縣",
}
OFFSHORE_ORDER = ["09007", "09020", "10016"]

VB_W, VB_H = 700, 920
MAIN_BOX = (12, 12, 676, 896)

# Mainland only (no Penghu / Kinmen / Matsu)
MAIN_LON = (119.95, 122.08)
MAIN_LAT = (21.86, 25.36)
COS = math.cos(math.radians(23.7))

ICON_W, ICON_H = 100, 58


def polys(geom):
    if geom["type"] == "Polygon":
        return [geom["coordinates"]]
    if geom["type"] == "MultiPolygon":
        return geom["coordinates"]
    raise ValueError(geom["type"])


def ring_area(ring):
    a = 0.0
    for i in range(len(ring) - 1):
        x1, y1 = ring[i]
        x2, y2 = ring[i + 1]
        a += x1 * y2 - x2 * y1
    return a / 2.0


def ring_centroid(ring):
    a = ring_area(ring)
    if abs(a) < 1e-15:
        xs = [p[0] for p in ring]
        ys = [p[1] for p in ring]
        return sum(xs) / len(xs), sum(ys) / len(ys)
    cx = cy = 0.0
    for i in range(len(ring) - 1):
        x1, y1 = ring[i]
        x2, y2 = ring[i + 1]
        cr = x1 * y2 - x2 * y1
        cx += (x1 + x2) * cr
        cy += (y1 + y2) * cr
    return cx / (6 * a), cy / (6 * a)


def dist2(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2


def is_excluded(cx, cy, tol=0.05):
    for x, y, _ in EXCLUDE_CENTROIDS:
        if dist2((cx, cy), (x, y)) < tol * tol:
            return True
    return False


def triangle_area(a, b, c):
    return abs((a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])) / 2)


def simplify_ring(ring, min_area=1.2e-9, min_pts=12):
    pts = list(ring)
    if pts[0] != pts[-1]:
        pts.append(pts[0])
    if len(pts) <= min_pts + 1:
        return pts
    open_pts = pts[:-1]
    while len(open_pts) > min_pts:
        areas = []
        n = len(open_pts)
        for i in range(n):
            a = open_pts[(i - 1) % n]
            b = open_pts[i]
            c = open_pts[(i + 1) % n]
            areas.append((triangle_area(a, b, c), i))
        areas.sort()
        if areas[0][0] >= min_area:
            break
        del open_pts[areas[0][1]]
    open_pts.append(open_pts[0])
    return open_pts


def project_geo(lon, lat):
    x0, y0, w, h = MAIN_BOX
    x = (lon - MAIN_LON[0]) * COS
    y = (lat - MAIN_LAT[0])
    width = (MAIN_LON[1] - MAIN_LON[0]) * COS
    height = MAIN_LAT[1] - MAIN_LAT[0]
    scale = min(w / width, h / height)
    ox = x0 + (w - width * scale) / 2
    oy = y0 + (h - height * scale) / 2
    sx = ox + x * scale
    sy = oy + (height - y) * scale
    return sx, sy


def path_from_rings(rings_xy):
    parts = []
    for ring in rings_xy:
        if len(ring) < 3:
            continue
        cmds = [f"M{ring[0][0]:.2f},{ring[0][1]:.2f}"]
        for x, y in ring[1:]:
            cmds.append(f"L{x:.2f},{y:.2f}")
        cmds.append("Z")
        parts.append("".join(cmds))
    return "".join(parts)


def collect_parts(feat, drop_far=True):
    parts = []
    dropped = []
    name = feat["properties"]["name"]
    code = feat["properties"]["code"]
    for poly in polys(feat["geometry"]):
        ext = poly[0]
        cx, cy = ring_centroid(ext)
        if drop_far and is_excluded(cx, cy):
            dropped.append({"code": code, "name": name, "centroid": [round(cx, 4), round(cy, 4)]})
            continue
        simp = []
        for i, ring in enumerate(poly):
            thr = 1.2e-9 if i == 0 else 2e-10
            min_pts = 12 if i == 0 else 8
            simp.append(simplify_ring(ring, min_area=thr, min_pts=min_pts))
        parts.append(simp)
    return parts, dropped



def main_cluster(parts, max_gap=0.45):
    """Keep the largest island and nearby islets; drop far outliers (e.g. 烏坵, 東引)
    so the icon silhouette stays readable. Positions are not nudged."""
    if len(parts) <= 1:
        return parts
    centroids = [ring_centroid(p[0]) for p in parts]
    areas = [abs(ring_area(p[0])) for p in parts]
    included = {max(range(len(parts)), key=lambda i: areas[i])}
    changed = True
    while changed:
        changed = False
        for i, c in enumerate(centroids):
            if i in included:
                continue
            if any(math.hypot(c[0] - centroids[j][0], c[1] - centroids[j][1]) <= max_gap for j in included):
                included.add(i)
                changed = True
    return [parts[i] for i in sorted(included)]


def fit_icon(parts, width=ICON_W, height=ICON_H, pad=0.10):
    """Fit all rings of a county (true relative positions) into a small viewBox."""
    coords = [pt for poly in parts for ring in poly for pt in ring]
    xs = [c[0] for c in coords]
    ys = [c[1] for c in coords]
    minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
    dx, dy = (maxx - minx) or 0.01, (maxy - miny) or 0.01
    minx -= dx * 0.04
    maxx += dx * 0.04
    miny -= dy * 0.04
    maxy += dy * 0.04
    inner_w = width * (1 - 2 * pad)
    inner_h = height * (1 - 2 * pad)
    geo_w = (maxx - minx) * COS
    geo_h = maxy - miny
    scale = min(inner_w / geo_w, inner_h / geo_h)
    ox = (width - geo_w * scale) / 2
    oy = (height - geo_h * scale) / 2

    def proj(lon, lat):
        return ox + (lon - minx) * COS * scale, oy + (maxy - lat) * scale

    rings = []
    for poly in parts:
        rings.extend([[proj(lon, lat) for lon, lat in ring] for ring in poly])
    return path_from_rings(rings), f"0 0 {width} {height}"


def main():
    geo = json.loads(SRC.read_text())
    features = {f["properties"]["code"]: f for f in geo["features"]}
    dropped = []

    LABEL_GEO = {
        "新北市": (121.45, 24.94),
        "臺北市": (121.56, 25.07),
        "桃園市": (121.20, 24.90),
        "基隆市": (121.73, 25.13),
        "新竹市": (120.97, 24.80),
        "嘉義市": (120.45, 23.48),
        "嘉義縣": (120.70, 23.45),
        "新竹縣": (121.22, 24.70),
    }
    NUDGE = {
        "苗栗縣": (0, 4),
        "臺中市": (6, 0),
        "彰化縣": (-6, 2),
        "南投縣": (4, 6),
        "雲林縣": (4, 2),
        "臺南市": (2, 4),
        "高雄市": (8, -4),
        "屏東縣": (4, 8),
        "宜蘭縣": (6, 4),
        "花蓮縣": (4, 2),
        "臺東縣": (6, 8),
    }
    CALLOUTS = {
        "基隆市": {"dx": 54, "dy": -26},
        "新竹市": {"dx": -62, "dy": -20},
        "嘉義市": {"dx": -66, "dy": 16},
    }

    regions = []
    for feat in geo["features"]:
        code = feat["properties"]["code"]
        name = feat["properties"]["name"]
        if code in OFFSHORE:
            continue
        parts, drop = collect_parts(feat, drop_far=True)
        dropped.extend(drop)
        if not parts:
            raise SystemExit(f"no mainland path for {code} {name}")
        path_cmds = []
        largest = None
        largest_a = 0
        for poly in parts:
            xy = [[project_geo(lon, lat) for lon, lat in ring] for ring in poly]
            path_cmds.append(path_from_rings(xy))
            a = abs(ring_area(poly[0]))
            if a > largest_a:
                largest_a = a
                largest = poly[0]
        if name in LABEL_GEO:
            gx, gy = LABEL_GEO[name]
        else:
            gx, gy = ring_centroid(largest)
        lx, ly = project_geo(gx, gy)
        dx, dy = NUDGE.get(name, (0, 0))
        rec = {
            "code": code,
            "name": name,
            "path": "".join(path_cmds),
            "label": [round(lx + dx, 2), round(ly + dy, 2)],
            "layer": "main",
            "callout": None,
        }
        if name in CALLOUTS:
            c = CALLOUTS[name]
            ax, ay = rec["label"]
            rec["callout"] = {
                "anchor": [ax, ay],
                "label": [round(ax + c["dx"], 2), round(ay + c["dy"], 2)],
            }
        regions.append(rec)

    islands = []
    for code in OFFSHORE_ORDER:
        feat = features[code]
        name = feat["properties"]["name"]
        parts, _ = collect_parts(feat, drop_far=False)
        # Tighter main-island group so the silhouette stays readable in a small
        # row icon. Far outliers (東引、烏坵、七美) are omitted from the icon
        # only; positions of the kept islets are not nudged.
        gap = {"09007": 0.15, "09020": 0.45, "10016": 0.34}.get(code, 0.45)
        d, vb = fit_icon(main_cluster(parts, max_gap=gap), pad=0.06)
        islands.append({
            "code": code,
            "name": name,
            "path": d,
            "viewBox": vb,
        })

    meta = {
        "viewBox": f"0 0 {VB_W} {VB_H}",
        "width": VB_W,
        "height": VB_H,
        "source": "內政部國土測繪中心 COUNTY_MOI_1140318（2025-03-18）",
        "derived_via": "plotdb/pdmaptw v2.4.0 GeoJSON",
        "license": "政府資料開放授權條款第 1 版（Open Government Data License, version 1.0）",
        "license_url": "https://data.gov.tw/license",
        "projection": "等距圓柱投影（標準緯線 23.7°N）。本島縣市依真實相對位置；連江、金門、澎湖改於「離島地區」面板以真實相對輪廓縮放顯示。",
        "exclusions": dropped,
        "notes": [
            "已省略宜蘭縣釣魚臺與高雄市東沙島，以免地圖範圍被拉得過寬。",
            "連江縣、金門縣、澎湖縣不畫在本島地圖上，改列於離島地區面板。",
        ],
        "islands": islands,
        "regions": regions,
    }
    OUT_JSON.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n")

    parts_svg = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VB_W} {VB_H}" width="100%" height="100%" role="img">',
        '<desc>2026 縣市長選舉政黨版圖本島界線（示意）。離島見離島地區面板。資料：內政部國土測繪中心 COUNTY_MOI_1140318，政府資料開放授權條款第 1 版。</desc>',
        '<g class="counties">',
    ]
    for r in regions:
        parts_svg.append(
            f'<path id="county-{r["code"]}" data-code="{r["code"]}" data-name="{r["name"]}" d="{r["path"]}"/>'
        )
    parts_svg.append("</g></svg>\n")
    OUT_SVG.write_text("\n".join(parts_svg))
    print("wrote", OUT_SVG, "bytes", OUT_SVG.stat().st_size)
    print("mainland", len(regions), "islands", [i["name"] for i in islands], "dropped", dropped)


if __name__ == "__main__":
    main()
