"""Tiny isometric line-art generator. Outputs SVG with themeable colours."""
import math

C = math.cos(math.radians(30))
S = 0.5


def P(x, y, z, ox, oy):
    return (ox + (x - y) * C, oy + (x + y) * S - z)


class Scene:
    def __init__(self, ox, oy, pal):
        self.ox, self.oy, self.pal = ox, oy, pal
        self.out = []

    def pt(self, x, y, z):
        return P(x, y, z, self.ox, self.oy)

    def poly(self, pts, fill, sw=1.6, extra=""):
        d = " ".join(f"{a:.1f},{b:.1f}" for a, b in (self.pt(*p) for p in pts))
        self.out.append(
            f'<polygon points="{d}" fill="{fill}" stroke="{self.pal["ink"]}" '
            f'stroke-width="{sw}" stroke-linejoin="round"{extra}/>'
        )

    def line(self, a, b, color=None, sw=1.6, dash=None):
        (x1, y1), (x2, y2) = self.pt(*a), self.pt(*b)
        da = f' stroke-dasharray="{dash}"' if dash else ""
        self.out.append(
            f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" '
            f'stroke="{color or self.pal["ink"]}" stroke-width="{sw}" stroke-linecap="round"{da}/>'
        )

    def box(self, x, y, z, w, d, h, top=None, left=None, right=None, sw=1.6):
        pal = self.pal
        # left-facing (+y) face, right-facing (+x) face, top
        self.poly([(x, y + d, z), (x + w, y + d, z), (x + w, y + d, z + h), (x, y + d, z + h)], left or pal["left"], sw)
        self.poly([(x + w, y, z), (x + w, y + d, z), (x + w, y + d, z + h), (x + w, y, z + h)], right or pal["right"], sw)
        self.poly([(x, y, z + h), (x + w, y, z + h), (x + w, y + d, z + h), (x, y + d, z + h)], top or pal["top"], sw)

    # draw on the +y face (front-left) of a box: u along x, v up along z
    def yface_rect(self, y, x0, z0, w, h, fill, sw=1.2):
        self.poly([(x0, y, z0), (x0 + w, y, z0), (x0 + w, y, z0 + h), (x0, y, z0 + h)], fill, sw)

    def xface_rect(self, x, y0, z0, d, h, fill, sw=1.2):
        self.poly([(x, y0, z0), (x, y0 + d, z0), (x, y0 + d, z0 + h), (x, y0, z0 + h)], fill, sw)

    def yface_line(self, y, x0, z0, x1, z1, color, sw=2):
        self.line((x0, y, z0), (x1, y, z1), color, sw)

    def xface_line(self, x, y0, z0, y1, z1, color, sw=2):
        self.line((x, y0, z0), (x, y1, z1), color, sw)

    def dot(self, x, y, z, r, fill):
        a, b = self.pt(x, y, z)
        self.out.append(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="{r}" fill="{fill}" stroke="{self.pal["ink"]}" stroke-width="1.2"/>')

    def svg(self, w, h, label):
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'role="img" aria-label="{label}">' + "".join(self.out) + "</svg>"
        )
