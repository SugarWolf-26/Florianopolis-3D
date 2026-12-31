#!/usr/bin/env python3
"""Converte um extrato OSM XML para o formato leve consumido pelo Floripa 3D.
Requer: Python 3.10+ e pyproj (pip install pyproj).
"""
from __future__ import annotations
import argparse, json, math, xml.etree.ElementTree as ET
from pathlib import Path
from pyproj import Transformer

ORIGEM_E, ORIGEM_N = 741822.77, 6945042.64
# WGS84 -> SIRGAS 2000 / UTM 22S (EPSG:31982)
TRANSFORM = Transformer.from_crs("EPSG:4326", "EPSG:31982", always_xy=True)
DRIVE = {"motorway", "motorway_link", "trunk", "trunk_link", "primary", "primary_link", "secondary", "secondary_link", "tertiary", "tertiary_link", "unclassified", "residential", "living_street", "service", "road", "busway"}
WIDTH = {"motorway": 13, "trunk": 12, "primary": 10, "secondary": 8, "tertiary": 7, "residential": 6, "unclassified": 5, "living_street": 4, "service": 4, "road": 6, "busway": 7}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("input", type=Path)
    ap.add_argument("--output", type=Path, default=Path("public/data/mapa.json"))
    args = ap.parse_args()
    root = ET.parse(args.input).getroot()
    nodes = {}
    for el in root.findall("node"):
        e, n = TRANSFORM.transform(float(el.attrib["lon"]), float(el.attrib["lat"]))
        nodes[int(el.attrib["id"])] = (e - ORIGEM_E, ORIGEM_N - n)
    roads, buildings, pois = [], [], []
    for way in root.findall("way"):
        tags = {t.attrib["k"]: t.attrib["v"] for t in way.findall("tag")}
        ids = [int(nd.attrib["ref"]) for nd in way.findall("nd")]
        if len(ids) < 2 or any(i not in nodes for i in ids):
            continue
        pts = [nodes[i] for i in ids]
        if "highway" in tags and tags["highway"] in DRIVE:
            roads.append({"id": int(way.attrib["id"]), "name": tags.get("name", ""), "class": tags["highway"], "points": pts,
                "oneway": tags.get("oneway") in ("yes", "1", "true") or tags.get("junction") == "roundabout",
                "lanes": max(1, min(8, int(tags.get("lanes", "2")) if tags.get("lanes", "2").isdigit() else 2)),
                "width": float(tags.get("width", WIDTH.get(tags["highway"], 5))),
                "bridge": tags.get("bridge", "no") not in ("no", ""), "tunnel": tags.get("tunnel", "no") not in ("no", ""),
                "surface": tags.get("surface", "unknown"), "maxspeed": tags.get("maxspeed", "")})
        if "building" in tags and len(pts) >= 4:
            if pts[0] != pts[-1]: pts.append(pts[0])
            levels = tags.get("building:levels", "")
            height = tags.get("height", "")
            try: h = float(height.replace("m", "").strip()) if height else (max(3, min(90, float(levels) * 3)) if levels else 6)
            except ValueError: h = 6
            buildings.append({"id": int(way.attrib["id"]), "name": tags.get("name", ""), "height": h, "points": pts})
        if tags.get("amenity") or tags.get("shop") or tags.get("tourism"):
            cx = sum(p[0] for p in pts) / len(pts); cz = sum(p[1] for p in pts) / len(pts)
            pois.append({"id": int(way.attrib["id"]), "name": tags.get("name", ""), "type": tags.get("amenity", tags.get("shop", tags.get("tourism", "poi"))), "x": cx, "z": cz})
    data = {"schemaVersion": 1, "source": "OpenStreetMap", "license": "ODbL-1.0", "origin": {"epsg": 31982, "e": ORIGEM_E, "n": ORIGEM_N}, "roads": roads, "buildings": buildings, "pois": pois}
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Gerado {args.output}: {len(roads)} vias para veículos, {len(buildings)} edifícios, {len(pois)} POIs")

if __name__ == "__main__": main()
