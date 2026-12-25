"""
Builds public/data/categories.json for all 78 Polish "The Floor" categories
using persistent HTTP/1.1 keep-alive connections to Wikipedia pageimages API
(pl + en fallback), Wikimedia Commons fallback, PokeAPI, FlagCDN, and SimpleIcons.
Caches responses to scripts/.cache_wiki.json so re-runs are instant and resilient.
"""

import http.client
import json
import re
import ssl
import sys
import time
import urllib.parse
from pathlib import Path

from catalog_part1 import CATEGORIES_PART_1
from catalog_part2 import CATEGORIES_PART_2
from catalog_part3 import CATEGORIES_PART_3
from expand_part1 import EXPANSIONS_PART_1
from expand_part2 import EXPANSIONS_PART_2
from clean_overrides import COMPLETE_OVERRIDES, DIRECT_IMAGE_OVERRIDES, PRUNE_ANSWERS

USER_AGENT = "TheFloorBoardGameApp/1.0 (https://github.com/the-floor; personal-board-game)"
BAD_FILENAME_PATTERNS = re.compile(
    r"(flag_of_|coat_of_arms|herb_|question_book|ambox|nuvola|commons-logo|wiki\.png|"
    r"locator_map|location_map|blank_map|stub|disambig|padlock|edit-clear|crystal_clear|"
    r"wiktionary|wikiquote|wikisource|red_pog|blue_pog|smiley|icon_|"
    r"collage|montage|assorted|various|infobox|diagram|chart|comparison|"
    r"poster|box_art|boxart|dvd_cover|book_cover|title_card|intertitle|wordmark|logotype|theatrical|_logo|logo_|"
    r"sketch|drawing|engraving|woodcut|lithograph|etching|illustration|koehler|botanical|"
    r"patent|blueprint|schemat|rysunek|szkic|shepard|woodwill|flora_|plate_|\.(gif|svg)$)",
    re.IGNORECASE,
)
COVER_ONLY_BAD_PATTERNS = re.compile(
    r"(logo|wordmark|logotype|icon|favicon|symbol)",
    re.IGNORECASE,
)

ALL_RAW_CATEGORIES = CATEGORIES_PART_1 + CATEGORIES_PART_2 + CATEGORIES_PART_3
ALL_EXPANSIONS = {**EXPANSIONS_PART_1, **EXPANSIONS_PART_2}
CACHE_PATH = Path(__file__).resolve().parent / ".cache_wiki.json"


class KeepAliveClient:
    def __init__(self, host: str):
        self.host = host
        self.ctx = ssl.create_default_context()
        self.conn: http.client.HTTPSConnection | None = None

    def _connect(self):
        self.close()
        self.conn = http.client.HTTPSConnection(self.host, timeout=20, context=self.ctx)

    def close(self):
        if self.conn is not None:
            try:
                self.conn.close()
            except Exception:
                pass
            self.conn = None

    def get_json(self, path: str, retries: int = 4) -> dict:
        for attempt in range(retries):
            try:
                if self.conn is None:
                    self._connect()
                assert self.conn is not None
                self.conn.request(
                    "GET",
                    path,
                    headers={
                        "User-Agent": USER_AGENT,
                        "Accept": "application/json",
                        "Connection": "keep-alive",
                    },
                )
                resp = self.conn.getresponse()
                body = resp.read()
                if resp.status == 200:
                    return json.loads(body.decode("utf-8"))
                if resp.status in (429, 500, 502, 503, 504):
                    time.sleep(1.5 * (attempt + 1))
                    self._connect()
                    continue
                return {}
            except Exception as e:
                self._connect()
                if attempt == retries - 1:
                    print(f"  [WARN] {self.host} failed: {e}", file=sys.stderr, flush=True)
                    return {}
                time.sleep(1.2 * (attempt + 1))
        return {}

    def get_text(self, path: str, retries: int = 3) -> str | None:
        for attempt in range(retries):
            try:
                if self.conn is None:
                    self._connect()
                assert self.conn is not None
                self.conn.request(
                    "GET",
                    path,
                    headers={"User-Agent": USER_AGENT, "Connection": "keep-alive"},
                )
                resp = self.conn.getresponse()
                body = resp.read()
                if 200 <= resp.status < 400:
                    return body.decode("utf-8", errors="ignore")
                if resp.status == 404:
                    return None
                time.sleep(0.8 * (attempt + 1))
            except Exception:
                self._connect()
                time.sleep(0.8 * (attempt + 1))
        return None


def load_cache() -> dict:
    if CACHE_PATH.exists():
        try:
            return json.loads(CACHE_PATH.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {"pl_photo": {}, "en_photo": {}, "pl_logo": {}, "en_logo": {}, "commons": {}, "simpleicons": {}}


def save_cache(cache: dict):
    CACHE_PATH.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")


def fetch_wiki_batch(
    lang: str,
    titles: list[str],
    allow_logos: bool,
    cache_bucket: dict[str, str | None],
) -> dict[str, str]:
    missing = list(dict.fromkeys(t for t in titles if t and t not in cache_bucket))
    if missing:
        client = KeepAliveClient(f"{lang}.wikipedia.org")
        batch_size = 45
        total_batches = (len(missing) + batch_size - 1) // batch_size
        print(
            f"Fetching {len(missing)} titles from {lang}.wikipedia.org "
            f"(allow_logos={allow_logos}, {total_batches} batches)...",
            flush=True,
        )
        try:
            for b_idx, i in enumerate(range(0, len(missing), batch_size), start=1):
                batch = missing[i : i + batch_size]
                params = urllib.parse.urlencode(
                    {
                        "action": "query",
                        "prop": "pageimages",
                        "piprop": "thumbnail|name",
                        "pithumbsize": "640",
                        "pilicense": "any" if allow_logos else "free",
                        "redirects": "1",
                        "format": "json",
                        "titles": "|".join(batch),
                    }
                )
                data = client.get_json(f"/w/api.php?{params}")
                query = data.get("query", {})
                if not query:
                    continue

                norm_map = {n["from"]: n["to"] for n in query.get("normalized", [])}
                redir_map = {r["from"]: r["to"] for r in query.get("redirects", [])}

                page_thumbs: dict[str, str] = {}
                for page in query.get("pages", {}).values():
                    title = page.get("title")
                    thumb = page.get("thumbnail", {})
                    src = thumb.get("source")
                    width = thumb.get("width", 0)
                    height = thumb.get("height", 0)
                    img_name = page.get("pageimage", "") or src or ""
                    if not title or not src:
                        continue
                    if width < 140 and height < 140:
                        continue
                    if not allow_logos and BAD_FILENAME_PATTERNS.search(img_name):
                        continue
                    if not allow_logos and img_name.lower().endswith(".svg"):
                        continue
                    page_thumbs[title] = src

                for orig in batch:
                    t = norm_map.get(orig, orig)
                    t = redir_map.get(t, t)
                    cache_bucket[orig] = page_thumbs.get(t)

                if b_idx % 5 == 0 or b_idx == total_batches:
                    print(f"  {lang} batch {b_idx}/{total_batches} done", flush=True)
                time.sleep(0.1)
        finally:
            client.close()

    return {k: v for k, v in cache_bucket.items() if isinstance(v, str) and v}


def slugify(text: str) -> str:
    s = text.lower()
    repl = {
        "ą": "a", "ć": "c", "ę": "e", "ł": "l", "ń": "n",
        "ó": "o", "ś": "s", "ź": "z", "ż": "z",
    }
    for k, v in repl.items():
        s = s.replace(k, v)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or "item"


def build_all():
    cache = load_cache()
    # Re-try previously None entries in logo buckets now that pilicense=any is active
    for bucket_name in ("en_logo", "pl_logo"):
        cache[bucket_name] = {k: v for k, v in cache.get(bucket_name, {}).items() if v}

    # Merge expansion items + quality overrides cleanly into categories
    merged_categories = []
    for cat in ALL_RAW_CATEGORIES:
        cat_copy = dict(cat)
        cid = cat["id"]
        if cid in COMPLETE_OVERRIDES:
            ov = COMPLETE_OVERRIDES[cid]
            cat_copy["items"] = list(ov["items"])
            if "source" in ov:
                cat_copy["source"] = ov["source"]
            if "allow_logos" in ov:
                cat_copy["allow_logos"] = ov["allow_logos"]
            if "maskTop" in ov:
                cat_copy["maskTop"] = ov["maskTop"]
            if "only_covers" in ov:
                cat_copy["only_covers"] = ov["only_covers"]
        else:
            base_items = list(cat["items"])
            extra = ALL_EXPANSIONS.get(cid, [])
            pruned = PRUNE_ANSWERS.get(cid, set())
            cat_copy["items"] = [it for it in (base_items + list(extra)) if it[0] not in pruned]
        merged_categories.append(cat_copy)

    print(f"Building {len(merged_categories)} categories...", flush=True)

    pl_photo_titles: list[str] = []
    en_photo_titles: list[str] = []
    pl_logo_titles: list[str] = []
    en_logo_titles: list[str] = []

    for cat in merged_categories:
        src = cat.get("source", "wiki")
        allow_logos = bool(cat.get("allow_logos", False))
        for item in cat["items"]:
            is_wiki_extra = src == "simpleicon" and len(item) >= 4 and item[3] == "wiki"
            if src != "wiki" and not is_wiki_extra:
                continue
            pl_t = item[1]
            en_t = item[2] if len(item) > 2 else ""
            if allow_logos or is_wiki_extra:
                if pl_t:
                    pl_logo_titles.append(pl_t)
                if en_t:
                    en_logo_titles.append(en_t)
            else:
                if pl_t:
                    pl_photo_titles.append(pl_t)
                if en_t:
                    en_photo_titles.append(en_t)

    pl_photos = fetch_wiki_batch("pl", pl_photo_titles, False, cache["pl_photo"])
    save_cache(cache)

    # Smart optimization: only query en_photo for items not already resolved by pl_photo!
    needed_en_photo_titles: list[str] = []
    for cat in merged_categories:
        if cat.get("source", "wiki") != "wiki" or cat.get("allow_logos"):
            continue
        for item in cat["items"]:
            pl_t = item[1]
            en_t = item[2] if len(item) > 2 else ""
            if en_t and pl_t not in pl_photos:
                needed_en_photo_titles.append(en_t)

    en_photos = fetch_wiki_batch("en", needed_en_photo_titles, False, cache["en_photo"])
    save_cache(cache)
    pl_logos = fetch_wiki_batch("pl", pl_logo_titles, True, cache["pl_logo"])
    save_cache(cache)
    en_logos = fetch_wiki_batch("en", en_logo_titles, True, cache["en_logo"])
    save_cache(cache)

    # Fallback logo/SVG pass for items still missing
    miss_en: list[str] = []
    miss_pl: list[str] = []
    for cat in merged_categories:
        if cat.get("source", "wiki") != "wiki" or cat.get("allow_logos"):
            continue
        for item in cat["items"]:
            pl_t, en_t = item[1], (item[2] if len(item) > 2 else "")
            if pl_t not in pl_photos and en_t not in en_photos:
                if en_t:
                    miss_en.append(en_t)
                if pl_t:
                    miss_pl.append(pl_t)

    if miss_en:
        en_logos = fetch_wiki_batch("en", miss_en, True, cache["en_logo"])
        save_cache(cache)
    if miss_pl:
        pl_logos = fetch_wiki_batch("pl", miss_pl, True, cache["pl_logo"])
        save_cache(cache)

    # Fetch and inline all SimpleIcons SVGs with explicit width/height (zero external CDN failures!)
    cache.setdefault("simpleicons_svg", {})
    si_paths = []
    for cat in merged_categories:
        if cat.get("source") == "simpleicon":
            for item in cat["items"]:
                if len(item) >= 4 and item[3] == "wiki":
                    continue
                key = f"{item[1]}/{item[2]}"
                if key not in cache["simpleicons_svg"]:
                    si_paths.append(key)

    if si_paths:
        print(f"Downloading & inlining {len(si_paths)} SimpleIcons SVGs...", flush=True)
        si_client = KeepAliveClient("cdn.simpleicons.org")
        try:
            for key in si_paths:
                svg = si_client.get_text(f"/{key}")
                if svg and "<svg" in svg:
                    # Inject explicit width/height and strip <title> so hovering doesn't spoil the answer!
                    svg = re.sub(r"<title>.*?</title>", "", svg, flags=re.IGNORECASE | re.DOTALL)
                    if "width=" not in svg[:120]:
                        svg = svg.replace("<svg ", '<svg width="256" height="256" ', 1)
                    cache["simpleicons_svg"][key] = (
                        "data:image/svg+xml;charset=utf-8," + urllib.parse.quote(svg, safe="")
                    )
                else:
                    cache["simpleicons_svg"][key] = None
        finally:
            si_client.close()
        save_cache(cache)

    # Identify any wiki items still needing Commons search
    commons_needed: list[str] = []
    for cat in merged_categories:
        src = cat.get("source", "wiki")
        allow_logos = bool(cat.get("allow_logos", False))
        for item in cat["items"]:
            is_wiki_extra = src == "simpleicon" and len(item) >= 4 and item[3] == "wiki"
            if src != "wiki" and not is_wiki_extra:
                continue
            pl_t, en_t = item[1], (item[2] if len(item) > 2 else "")
            if allow_logos or is_wiki_extra:
                found = en_logos.get(en_t) or pl_logos.get(pl_t)
            else:
                found = (
                    pl_photos.get(pl_t)
                    or en_photos.get(en_t)
                    or en_logos.get(en_t)
                    or pl_logos.get(pl_t)
                )
            if not found:
                q = en_t or pl_t
                if q and q not in cache["commons"]:
                    commons_needed.append(q)

    commons_needed = list(dict.fromkeys(commons_needed))
    if commons_needed:
        print(f"Searching Wikimedia Commons for {len(commons_needed)} remaining items...", flush=True)
        c_client = KeepAliveClient("commons.wikimedia.org")
        try:
            for idx, q in enumerate(commons_needed, start=1):
                params = urllib.parse.urlencode(
                    {
                        "action": "query",
                        "generator": "search",
                        "gsrnamespace": "6",
                        "gsrlimit": "4",
                        "gsrsearch": f"{q} filetype:bitmap",
                        "prop": "imageinfo",
                        "iiprop": "url|size",
                        "iiurlwidth": "640",
                        "format": "json",
                    }
                )
                data = c_client.get_json(f"/w/api.php?{params}")
                pages = data.get("query", {}).get("pages", {})
                best = None
                for page in sorted(pages.values(), key=lambda p: p.get("index", 999)):
                    title = page.get("title", "")
                    if BAD_FILENAME_PATTERNS.search(title):
                        continue
                    infos = page.get("imageinfo", [])
                    if infos:
                        best = infos[0].get("thumburl") or infos[0].get("url")
                        if best:
                            break
                cache["commons"][q] = best
                if idx % 10 == 0 or idx == len(commons_needed):
                    print(f"  Commons {idx}/{len(commons_needed)}", flush=True)
                time.sleep(0.08)
        finally:
            c_client.close()
        save_cache(cache)

    # Assemble final JSON
    built_categories = []
    total_cards = 0
    skipped = []

    for cat in merged_categories:
        cat_id = cat["id"]
        src = cat.get("source", "wiki")
        allow_logos = bool(cat.get("allow_logos", False))
        only_covers = bool(cat.get("only_covers", False))
        cards = []
        seen = set()
        seen_urls = set()

        for idx, item in enumerate(cat["items"]):
            answer = item[0]
            if answer in seen:
                continue

            image_url = DIRECT_IMAGE_OVERRIDES.get((cat_id, answer))
            aliases = None
            is_wiki_extra = src == "simpleicon" and len(item) >= 4 and item[3] == "wiki"

            if image_url:
                aliases = item[3] if (src == "wiki" and len(item) > 3) else None
            elif src == "flag" or (len(item) >= 3 and item[2] == "flag"):
                iso = item[1]
                aliases = item[3] if (len(item) > 3 and item[2] == "flag") else (item[2] if len(item) > 2 and item[2] != "flag" else None)
                image_url = f"https://flagcdn.com/w640/{iso}.png"
            elif src == "pokemon":
                poke_id = item[1]
                aliases = item[2] if len(item) > 2 else None
                image_url = (
                    f"https://raw.githubusercontent.com/PokeAPI/sprites/master/"
                    f"sprites/pokemon/other/official-artwork/{poke_id}.png"
                )
            elif src == "simpleicon" and not is_wiki_extra:
                key = f"{item[1]}/{item[2]}"
                aliases = item[3] if len(item) > 3 else None
                inlined = cache["simpleicons_svg"].get(key)
                if inlined:
                    image_url = inlined
            else:
                pl_t = item[1]
                en_t = item[2] if len(item) > 2 else ""
                aliases = item[3] if (not is_wiki_extra and len(item) > 3) else None
                if allow_logos or is_wiki_extra:
                    image_url = en_logos.get(en_t) or pl_logos.get(pl_t)
                else:
                    image_url = (
                        pl_photos.get(pl_t)
                        or en_photos.get(en_t)
                        or en_logos.get(en_t)
                        or pl_logos.get(pl_t)
                    )
                if not image_url:
                    image_url = cache["commons"].get(en_t or pl_t)

                # Reject collages/montages/text-posters on non-logo categories
                if image_url and not allow_logos and BAD_FILENAME_PATTERNS.search(image_url):
                    image_url = None
                # For magazine covers, reject pure text-only logos
                if image_url and only_covers and (
                    COVER_ONLY_BAD_PATTERNS.search(image_url) or ".svg" in image_url.lower()
                ):
                    image_url = None

            if image_url:
                norm_url = image_url.split("?")[0].lower()
                if norm_url in seen_urls:
                    skipped.append((cat["name"], f"{answer} (DUPE URL)"))
                    continue
                seen.add(answer)
                seen_urls.add(norm_url)
                card = {
                    "id": f"{cat_id}-{idx}-{slugify(answer)}",
                    "answer": answer,
                    "imageUrl": image_url,
                }
                if aliases:
                    card["aliases"] = aliases
                cards.append(card)
            else:
                skipped.append((cat["name"], answer))

        cat_obj = {
            "id": cat_id,
            "name": cat["name"],
            "description": cat["description"],
            "icon": cat["icon"],
            "group": cat.get("group", "Inne"),
            "cards": cards,
        }
        if cat.get("maskTop"):
            cat_obj["maskTop"] = True
        if cat_id in ("zagraniczne-kluby-pilkarskie", "druzyny-sportowe-nie-pilka"):
            cat_obj["lightSurface"] = True
        built_categories.append(cat_obj)
        total_cards += len(cards)

    out_path = Path(__file__).resolve().parent.parent / "public" / "data" / "categories.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(built_categories, f, ensure_ascii=False, separators=(",", ":"))

    size_kb = out_path.stat().st_size / 1024
    print(f"\nDONE! Built {len(built_categories)} categories, {total_cards} verified cards.", flush=True)
    print(f"Output: {out_path} ({size_kb:.1f} KB)", flush=True)

    low_cats = [c for c in built_categories if len(c["cards"]) < 32]
    if low_cats:
        print("\nCategories with < 32 cards:", flush=True)
        for c in low_cats:
            print(f"  - {c['name']}: {len(c['cards'])} cards", flush=True)

    if skipped:
        print(f"\nSkipped {len(skipped)} items:", flush=True)
        for cname, ans in skipped[:30]:
            print(f"  - [{cname}] {ans}", flush=True)


if __name__ == "__main__":
    build_all()
