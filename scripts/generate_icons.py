"""Generate crisp 192x192 and 512x512 PNG PWA icons for The Floor using stdlib only."""
import struct
import zlib
from pathlib import Path


def write_png(path: Path, width: int, height: int, rgba_rows: list[bytes]):
    def chunk(chunk_type: bytes, data: bytes) -> bytes:
        c = chunk_type + data
        return struct.pack(">I", len(data)) + c + struct.pack(">I", zlib.crc32(c) & 0xFFFFFFFF)

    raw = b"".join(b"\x00" + row for row in rgba_rows)
    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    png = (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"IDAT", zlib.compress(raw, 9))
        + chunk(b"IEND", b"")
    )
    path.write_bytes(png)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * max(0.0, min(1.0, t))


def render_icon(size: int, maskable: bool = False) -> list[bytes]:
    rows: list[bytes] = []
    # Safe zone for maskable is inner 80%, standard uses 74% grid
    pad = int(size * (0.20 if maskable else 0.14))
    gap = max(4, int(size * 0.04))
    grid_size = size - 2 * pad
    cell = (grid_size - 2 * gap) // 3
    border = max(3, int(size * 0.025))
    radius = max(4, int(cell * 0.16))

    # Precompute 3x3 cell boxes
    cells = []
    for r in range(3):
        for c in range(3):
            x0 = pad + c * (cell + gap)
            y0 = pad + r * (cell + gap)
            x1 = x0 + cell
            y1 = y0 + cell
            # Highlighted tiles like The Floor territories
            kind = "empty"
            if (r, c) in ((0, 1), (2, 2)):
                kind = "cyan"
            elif (r, c) in ((1, 1), (1, 0)):
                kind = "amber"
            cells.append((x0, y0, x1, y1, kind))

    def inside_rounded_rect(px: int, py: int, x0: int, y0: int, x1: int, y1: int, rad: int) -> bool:
        if px < x0 or px >= x1 or py < y0 or py >= y1:
            return False
        cx = max(x0 + rad, min(px, x1 - 1 - rad))
        cy = max(y0 + rad, min(py, y1 - 1 - rad))
        dx = px - cx
        dy = py - cy
        return dx * dx + dy * dy <= rad * rad

    outer_r = 0 if maskable else int(size * 0.19)

    for y in range(size):
        row = bytearray(size * 4)
        ty = y / max(1, size - 1)
        for x in range(size):
            tx = x / max(1, size - 1)
            # Rounded icon silhouette for standard icon
            if outer_r > 0 and not inside_rounded_rect(x, y, 0, 0, size, size, outer_r):
                continue

            # Dark studio gradient background
            bg_r = int(lerp(13, 6, (tx + ty) * 0.5))
            bg_g = int(lerp(22, 10, (tx + ty) * 0.5))
            bg_b = int(lerp(44, 22, (tx + ty) * 0.5))

            r_col, g_col, b_col = bg_r, bg_g, bg_b

            for x0, y0, x1, y1, kind in cells:
                if inside_rounded_rect(x, y, x0, y0, x1, y1, radius):
                    inner = inside_rounded_rect(
                        x, y, x0 + border, y0 + border, x1 - border, y1 - border, max(2, radius - border)
                    )
                    if not inner:
                        # Neon gradient border
                        t = (tx + ty) * 0.5
                        if kind == "amber":
                            r_col, g_col, b_col = 251, 191, 36
                        elif kind == "cyan":
                            r_col, g_col, b_col = 56, 189, 248
                        else:
                            r_col = int(lerp(56, 129, t))
                            g_col = int(lerp(189, 140, t))
                            b_col = int(lerp(248, 248, t))
                    else:
                        if kind == "cyan":
                            r_col, g_col, b_col = 22, 92, 134
                        elif kind == "amber":
                            r_col, g_col, b_col = 148, 92, 18
                        else:
                            r_col, g_col, b_col = 15, 25, 48
                    break

            off = x * 4
            row[off] = r_col
            row[off + 1] = g_col
            row[off + 2] = b_col
            row[off + 3] = 255
        rows.append(bytes(row))
    return rows


def main():
    pub = Path(__file__).resolve().parent.parent / "public"
    write_png(pub / "icon-192.png", 192, 192, render_icon(192, maskable=False))
    write_png(pub / "icon-512.png", 512, 512, render_icon(512, maskable=False))
    write_png(pub / "icon-maskable-512.png", 512, 512, render_icon(512, maskable=True))
    print("Generated icon-192.png, icon-512.png, icon-maskable-512.png")


if __name__ == "__main__":
    main()
