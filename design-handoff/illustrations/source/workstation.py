"""Scene: QA workstation — desk with a test-run monitor, CI server rack, Kanban board, a bug caught under a glass."""
import sys
from iso import Scene

LIGHT = dict(ink="#121212", top="#FBFAF7", left="#F3F1EC", right="#E4E0D7", accent="#4ADE80", bug="#E8501C", grid="#D3CEC3", note="#F2C230")
DARK = dict(ink="#EDEBE6", top="#262624", left="#1A1A19", right="#121211", accent="#4ADE80", bug="#E8501C", grid="#34332F", note="#F2C230")
THEME = dict(ink="var(--ink)", top="var(--card)", left="var(--bg)", right="var(--line)", accent="#4ADE80", bug="#E8501C", grid="var(--line)", note="#F2C230")


def build(pal):
    s = Scene(236, 190, pal)
    A = pal["accent"]
    W, D = 300, 240

    # floor plate with grid
    s.box(0, 0, -10, W, D, 10)
    for i in range(20, W, 20):
        s.line((i, 0, 0), (i, D, 0), pal["grid"], 1)
    for j in range(20, D, 20):
        s.line((0, j, 0), (W, j, 0), pal["grid"], 1)

    # server rack (back left)
    s.box(16, 18, 0, 64, 56, 190)
    for k in range(8):
        z = 18 + k * 21
        s.yface_rect(74, 24, z, 48, 14, pal["top"])
        s.dot(64, 74, z + 7, 2.6, A if k % 3 != 1 else pal["top"])
        s.dot(56, 74, z + 7, 2.6, A if k % 2 == 0 else pal["top"])
    # CI cable from rack to desk
    s.line((80, 50, 2), (146, 50, 2), A, 2.6)
    s.line((146, 50, 2), (146, 100, 2), A, 2.6)

    # floating pass tile above the rack
    s.box(96, 6, 178, 32, 32, 6, top=A, left=A, right=A)
    s.line((104, 22, 184), (110, 28, 184), "#121212", 3)
    s.line((110, 28, 184), (122, 13, 184), "#121212", 3)

    # desk
    for lx, ly in [(130, 92), (276, 92), (130, 160), (276, 160)]:
        s.box(lx, ly, 0, 6, 6, 72)
    s.box(124, 86, 72, 166, 82, 7)

    # monitor (screen faces +y)
    s.box(196, 104, 79, 22, 14, 4)
    s.box(203, 108, 83, 8, 5, 18)
    s.box(154, 104, 100, 108, 6, 66)
    s.yface_rect(110, 160, 106, 96, 54, pal["right"])
    for r in range(4):
        z = 148 - r * 12
        s.yface_line(110, 166, z - 2, 170, z - 6, A, 2.4)
        s.yface_line(110, 170, z - 6, 177, z + 1, A, 2.4)
        s.yface_line(110, 184, z - 2, 184 + (60 - r * 9), z - 2, pal["ink"], 2.2)

    # laptop (right side of desk)
    s.box(242, 128, 79, 36, 26, 2)
    s.box(242, 126, 81, 36, 3, 24, left=pal["right"])
    s.yface_line(129, 248, 92, 270, 92, A, 2)
    s.yface_line(129, 248, 97, 262, 97, pal["ink"], 1.6)

    # keyboard, mouse, mug
    s.box(166, 128, 79, 64, 18, 3)
    for i in range(172, 226, 8):
        s.line((i, 131, 82), (i, 143, 82), pal["grid"], 1)
    s.box(136, 106, 79, 12, 12, 14, top=pal["right"])

    # chair
    s.box(192, 196, 0, 6, 6, 40)
    s.box(172, 186, 40, 46, 46, 6)
    s.box(172, 228, 46, 46, 6, 54)

    # plant (front left)
    s.box(28, 182, 0, 26, 26, 26, left=pal["right"])
    s.box(30, 184, 26, 22, 22, 2, top="#6B4A32")
    s.box(39, 193, 28, 4, 4, 14)
    s.box(28, 182, 42, 26, 26, 30, top=A, left=A, right=A)
    s.line((28, 208, 56), (54, 208, 56), pal["ink"], 1.2)
    s.line((54, 182, 62), (54, 208, 62), pal["ink"], 1.2)

    # caught bug under a glass dome (front right)
    s.box(250, 196, 0, 30, 30, 6)
    s.dot(265, 211, 10, 6.5, pal["bug"])
    s.line((265, 204, 10), (265, 201, 16), pal["ink"], 1.6)
    s.box(252, 198, 6, 26, 26, 30, top="none", left="none", right="none", sw=1.4)

    return s.svg(520, 490, "Isometric illustration of a QA workstation: a desk with a monitor showing passing tests, a server rack running CI, and a bug caught under a glass")


if __name__ == "__main__":
    print(build({"light": LIGHT, "dark": DARK, "theme": THEME}[sys.argv[1]]))
