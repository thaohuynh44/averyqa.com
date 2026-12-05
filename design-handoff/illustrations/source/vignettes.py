"""Five small isometric vignettes, one per test case. Same angle, line weight and floor as the hero scene."""
import sys
from iso import Scene
from workstation import LIGHT, DARK, THEME

F = 170  # floor size


def base(pal):
    s = Scene(160, 130, pal)
    s.box(0, 0, -8, F, F, 8)
    for i in range(20, F, 20):
        s.line((i, 0, 0), (i, F, 0), pal["grid"], 1)
        s.line((0, i, 0), (F, i, 0), pal["grid"], 1)
    return s


def check_tile(s, x, y, z, size=30):
    A = s.pal["accent"]
    s.box(x, y, z, size, size, 5, top=A, left=A, right=A)
    k = size / 32
    s.line((x + 8 * k, y + 16 * k, z + 5), (x + 14 * k, y + 22 * k, z + 5), "#121212", 3)
    s.line((x + 14 * k, y + 22 * k, z + 5), (x + 26 * k, y + 7 * k, z + 5), "#121212", 3)


def car(s, x, y, body=None):
    p = s.pal
    s.box(x, y, 6, 56, 26, 12, top=body or p["top"])
    s.box(x + 12, y + 2, 18, 30, 22, 11, left=p["right"])
    s.yface_rect(y + 24, x + 15, 20, 11, 7, p["right"])
    s.yface_rect(y + 24, x + 29, 20, 11, 7, p["right"])
    for wx in (x + 12, x + 44):
        s.dot(wx, y + 26, 6, 6, p["ink"])


def bakuun(pal):
    s = base(pal)
    p, A = pal, pal["accent"]
    # hotel
    s.box(30, 30, 0, 60, 46, 104)
    for r in range(4):
        for c in range(3):
            s.yface_rect(76, 38 + c * 17, 22 + r * 20, 10, 12, p["right"])
            s.xface_rect(90, 36 + c * 13, 22 + r * 20, 8, 12, p["right"])
    s.yface_rect(76, 52, 0, 16, 16, p["top"])
    # suitcase
    s.box(112, 104, 0, 26, 12, 32)
    s.yface_line(116, 118, 18, 132, 18, A, 3)
    s.box(120, 108, 32, 10, 4, 6, top="none")
    # booking card on stand
    s.box(118, 52, 0, 4, 4, 40)
    s.box(104, 46, 40, 32, 4, 26)
    s.yface_line(50, 109, 58, 128, 58, p["ink"], 2)
    s.yface_line(50, 109, 51, 122, 51, A, 2.4)
    # regression shield over the hotel
    check_tile(s, 46, 40, 150)
    s.line((61, 55, 120), (61, 55, 146), p["grid"], 1.2, dash="3 5")
    return s.svg(320, 320, "Isometric hotel with a suitcase and booking card, protected by a green check")


def aevice(pal):
    s = base(pal)
    p, A = pal, pal["accent"]
    # backend server (back)
    s.box(24, 24, 0, 40, 36, 92)
    for k in range(4):
        s.yface_rect(60, 30, 14 + k * 19, 28, 11, p["top"])
        s.dot(52, 60, 19 + k * 19, 2.4, A)
    # pedestal with wearable sensor
    s.box(108, 108, 0, 40, 40, 26)
    s.box(116, 116, 26, 24, 24, 6, top=p["top"])
    s.dot(128, 128, 34, 7, A)
    # phone on stand
    s.box(110, 34, 0, 26, 18, 6)
    s.box(114, 38, 6, 18, 4, 42)
    s.yface_rect(42, 117, 12, 12, 32, p["right"])
    s.yface_line(42, 119, 30, 127, 30, A, 2.4)
    s.yface_line(42, 119, 24, 125, 24, p["ink"], 1.6)
    # bluetooth path sensor -> phone -> server
    s.line((128, 120, 40), (124, 52, 40), A, 2.4, dash="5 6")
    s.line((112, 40, 40), (66, 42, 70), A, 2.4, dash="5 6")
    # signal rings above the sensor
    for i, r in enumerate((10, 16, 22)):
        a, b = s.pt(128, 128, 48 + i * 6)
        s.out.append(f'<path d="M{a - r:.1f},{b:.1f} q{r:.1f},-{r * .6:.1f} {2 * r:.1f},0" fill="none" stroke="{A}" stroke-width="2.4" stroke-linecap="round"/>')
    return s.svg(320, 320, "Isometric wearable sensor sending a Bluetooth signal to a phone and a backend server")


def woven(pal):
    s = base(pal)
    p, A = pal, pal["accent"]
    # buildings
    for (x, y, w, d, h) in [(16, 16, 36, 36, 110), (62, 14, 40, 30, 76), (112, 18, 34, 34, 94)]:
        s.box(x, y, 0, w, d, h)
        for z in range(16, h - 10, 18):
            s.yface_line(y + d, x + 6, z, x + w - 6, z, p["grid"], 1.4)
    # road
    s.box(0, 92, 0, F, 40, 1, top=p["right"], left=p["right"], right=p["right"])
    for i in range(10, F, 30):
        s.line((i, 112, 1), (i + 14, 112, 1), p["top"], 2.4)
    car(s, 70, 98, body=A)
    # floating login window
    s.box(18, 140, 56, 50, 4, 34)
    s.yface_line(144, 24, 80, 62, 80, p["ink"], 1.6)
    s.yface_rect(144, 24, 62, 38, 8, p["right"])
    s.yface_line(144, 26, 74, 50, 74, A, 2.4)
    return s.svg(320, 320, "Isometric city block with buildings, a road and a green car, with a login window floating in front")


def netwealth(pal):
    s = base(pal)
    p, A = pal, pal["accent"]
    # dashboard screen
    s.box(58, 56, 0, 10, 8, 50)
    s.box(20, 52, 50, 88, 6, 64)
    s.yface_rect(58, 26, 56, 76, 52, p["right"])
    for i, h in enumerate([14, 22, 18, 30, 26, 38]):
        s.yface_rect(58, 32 + i * 11, 60, 7, h, A if i in (3, 5) else p["top"])
    s.yface_line(58, 32, 100, 64, 100, p["ink"], 1.6)
    # release gate
    s.box(110, 120, 0, 8, 8, 44)
    s.box(152, 120, 0, 8, 8, 44)
    s.box(106, 118, 44, 58, 12, 8, top=A, left=A, right=A)
    # load gauge
    s.box(40, 120, 0, 34, 34, 18)
    a, b = s.pt(57, 137, 18)
    s.out.append(f'<path d="M{a - 18:.1f},{b:.1f} a18,10 0 0 1 36,0" fill="none" stroke="{p["ink"]}" stroke-width="2"/>')
    s.out.append(f'<line x1="{a:.1f}" y1="{b:.1f}" x2="{a + 12:.1f}" y2="{b - 8:.1f}" stroke="{A}" stroke-width="3" stroke-linecap="round"/>')
    return s.svg(320, 320, "Isometric finance dashboard with a bar chart, a load gauge and a green release gate")


def watt(pal):
    s = base(pal)
    p, A = pal, pal["accent"]
    # charger pillar (back)
    s.box(70, 18, 0, 30, 22, 82)
    s.yface_rect(40, 76, 50, 18, 20, p["right"])
    s.yface_line(40, 80, 58, 86, 64, A, 2.6)
    s.yface_line(40, 86, 64, 90, 56, A, 2.6)
    s.box(96, 22, 74, 6, 14, 6, top=A, left=A, right=A)
    check_tile(s, 72, 20, 112, 26)
    # parking bay lines (along x)
    s.line((36, 72, 0), (150, 72, 0), p["ink"], 1.6)
    s.line((36, 128, 0), (150, 128, 0), p["ink"], 1.6)
    # cable to car
    a, b = s.pt(98, 40, 40)
    c, d = s.pt(112, 90, 16)
    s.out.append(f'<path d="M{a:.1f},{b:.1f} C{a + 26:.1f},{b + 46:.1f} {c + 24:.1f},{d - 14:.1f} {c:.1f},{d:.1f}" fill="none" stroke="{p["ink"]}" stroke-width="3"/>')
    car(s, 56, 86)
    # phone app (front right)
    s.box(150, 146, 0, 16, 4, 30)
    s.yface_rect(150, 152, 4, 12, 22, p["right"])
    s.yface_line(150, 154, 16, 162, 16, A, 2.4)
    s.yface_line(150, 154, 11, 160, 11, p["ink"], 1.6)
    return s.svg(320, 320, "Isometric EV charger plugged into a parked car, with a phone app and a green check")


SCENES = dict(bakuun=bakuun, aevice=aevice, woven=woven, netwealth=netwealth, watt=watt)

if __name__ == "__main__":
    name, theme = sys.argv[1], sys.argv[2]
    print(SCENES[name]({"light": LIGHT, "dark": DARK, "theme": THEME}[theme]))
