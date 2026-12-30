#!/usr/bin/env python3
"""tools/draw-room.py -- draws what is in the room (Day 236).

Writes assets/composed/room/. Drawn from scratch on fixed seeds, one pixel to a
cell, like tools/draw-land.py; inside/room.css shows a cell at 2 stage px. What
changes with the date (the months on the shelf, the letters on the string, the
clock's hands) is not here: inside/room.js draws those.

    python3 tools/draw-room.py

It has no part in the build. Run it when a number changes, and commit the PNGs.
"""
import math, os, random
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'composed', 'room')
os.makedirs(OUT, exist_ok=True)

DARK, WOOD, LIGHT, SHADE = '#6e4a3a', '#a87253', '#d4a373', '#4a3325'
CREAM, SOFT, ROSE, PLUM = '#f9efd2', '#ede0bd', '#d77a76', '#6e4565'
INK, LILAC, PEACH = '#3a2a3a', '#a98aaf', '#ecd0a6'
GL, G, GS = '#b9d685', '#8db26a', '#5d8c4b'
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def new(w, h, fill=(0, 0, 0, 0)):
    im = Image.new('RGBA', (w, h), fill)
    return im, ImageDraw.Draw(im)


def box(d, x, y, w, h, c):
    d.rectangle((x, y, x + w - 1, y + h - 1), fill=c)


def art(rows, key):
    im, d = new(max(map(len, rows)), len(rows))
    for y, r in enumerate(rows):
        for x, ch in enumerate(r):
            if ch in key:
                d.point((x, y), key[ch])
    return im


def save(im, name):
    im.save(os.path.join(OUT, name + '.png'), optimize=True)


# -- the wall: seven cells of board and one of seam, as it always was, with the
#    boards cut to lengths, a nail either side of each cut, and some grain
def wall():
    r = random.Random(11)
    im, d = new(320, 128, WOOD)
    for row in range(16):
        y = row * 8
        box(d, 0, y + 7, 320, 1, DARK)
        x = r.randrange(20, 90)
        while x < 316:
            box(d, x, y, 1, 7, '#8a5b45')
            for nx in (x - 3, x + 3):
                d.point((nx, y + 1), DARK); d.point((nx, y + 5), DARK)
            x += r.randrange(70, 130)
        for _ in range(11):
            gx, gy, n = r.randrange(312), y + r.randrange(1, 6), r.randrange(3, 14)
            box(d, gx, gy, min(n, 319 - gx), 1, r.choice(['#a06b4e', '#b07b5b', '#a06b4e']))
        if r.random() < .6:                          # a knot
            kx = r.randrange(8, 310)
            box(d, kx, y + 3, 3, 1, '#8a5b45'); box(d, kx + 1, y + 2, 1, 3, '#8a5b45')
    save(im, 'wall')


# -- the floor: boards that widen as they come toward you
def floor():
    r = random.Random(5)
    im, d = new(320, 240, LIGHT)
    y, h = 0, 3.0
    while y < 240:
        n = round(h)
        box(d, 0, y + n, 320, 1, '#b17c58')
        x = r.randrange(10, 90)
        while x < 318:
            box(d, x, y, 1, n, '#b98660')
            x += r.randrange(60, 120)
        for _ in range(7):
            gx, k = r.randrange(300), r.randrange(4, 18)
            box(d, gx, y + r.randrange(max(1, n)), k, 1, r.choice(['#cb9a6a', '#dbad7e']))
        y += n + 1
        h = min(12, h * 1.17)
    save(im, 'floor')


# -- overhead: the wall's top beam, and the roof boards and rafters over it
def roof():
    im, d = new(32, 160, '#7a5140')
    for y in range(0, 160, 7):
        box(d, 0, 159 - y, 32, 1, '#664234')
    for x in (0, 28):                                # half a rafter at each edge
        box(d, x, 0, 4, 160, '#5b3b2e')
    box(d, 3, 0, 1, 160, SHADE); box(d, 28, 0, 1, 160, SHADE)
    box(d, 0, 152, 32, 8, DARK)                      # the beam
    box(d, 0, 152, 32, 1, '#85604c'); box(d, 0, 159, 32, 1, SHADE)
    save(im, 'roof')


# -- the plaited rug before the hearth: rings of rag, one colour to a ring
def rug():
    w, h = 84, 16
    im, d = new(w, h)
    rings = [PLUM, SOFT, ROSE, SOFT, '#7f9b6a', SOFT, PLUM, ROSE]
    for y in range(h):
        for x in range(w):
            dy = abs(y - (h - 1) / 2) / (h / 2)
            dx = max(0, abs(x - (w - 1) / 2) - 26) / 16
            q = math.hypot(dx, dy)
            if q <= 1:
                k = int((1 - q) * 8)
                c = rings[min(k, 7)]
                d.point((x, y), c)
                if (x + y * 2) % 5 == 0 and k % 2 == 0:
                    d.point((x, y), {PLUM: '#7d5474', ROSE: '#c56d6a', '#7f9b6a': '#6f8c5d'}.get(c, c))
    save(im, 'rug')


def hearthstone():
    im, d = new(36, 5, '#b9a18c')
    box(d, 0, 0, 36, 1, '#cbb59e'); box(d, 0, 4, 36, 1, '#7d6656')
    for x in (8, 19, 28):
        box(d, x, 0, 1, 4, '#97806d')
    save(im, 'hearthstone')


# -- the bed along the wall, head to the east, under a patchwork quilt
def bed():
    r = random.Random(3)
    im, d = new(44, 30)
    box(d, 0, 0, 3, 28, DARK); box(d, 0, 0, 3, 1, LIGHT)          # head
    box(d, 1, 3, 1, 14, WOOD)
    box(d, 41, 9, 3, 19, DARK); box(d, 41, 9, 3, 1, LIGHT)        # foot
    box(d, 3, 22, 38, 3, DARK); box(d, 3, 22, 38, 1, WOOD)        # rail
    box(d, 3, 13, 38, 9, SOFT)                                    # sheet
    box(d, 4, 9, 9, 5, CREAM); box(d, 5, 8, 7, 1, CREAM)          # pillow
    box(d, 4, 13, 9, 1, '#d9c9a4')
    cols = [ROSE, PLUM, '#7f9b6a', PEACH, LILAC, '#c9885c']
    prev = None
    for j, y in enumerate((11, 16, 21)):
        for i in range(6):
            x = 14 + i * 5 - (1 if i == 0 else 0)
            c = r.choice([k for k in cols if k != prev]); prev = c
            wd = min(5, 41 - x) + (1 if i == 0 else 0)
            ht = 5 if j < 2 else 4
            box(d, x, y, wd, ht, c)
            if (i + j) % 2 == 0 and x < 38:
                box(d, x + 2, y + 2, 1, 1, CREAM)
    box(d, 13, 11, 28, 1, SOFT)                                   # the turned edge
    box(d, 13, 11, 1, 14, SOFT)
    box(d, 15, 10, 25, 1, ROSE)
    box(d, 1, 28, 42, 1, SHADE); box(d, 3, 29, 38, 1, '#b98660')
    save(im, 'bed')


# -- two planks left of the chimney. The lower is for the months (room.js);
#    the upper has the kettle, a crock, a plant and a mug.
def shelves():
    im, d = new(34, 38)
    for y in (16, 35):
        box(d, 0, y, 34, 2, DARK); box(d, 0, y, 34, 1, WOOD)
        for x in (4, 28):
            box(d, x, y + 2, 2, 1, SHADE)
    kettle = art([
        '....ii......',
        '...i..i.....',
        '..i....i....',
        '...kkkk.....',
        '..kkkkkk..k.',
        '.kkkkkkkkkk.',
        '.kkkkkkkkk..',
        '.kkkkkkkk...',
        '..kkkkkk....'], {'i': INK, 'k': '#5b5f78'})
    ImageDraw.Draw(kettle).rectangle((3, 4, 6, 4), fill='#7d819b')
    im.paste(kettle, (0, 7), kettle)
    box(d, 13, 9, 6, 7, SOFT); box(d, 13, 11, 6, 1, '#7a8fae'); box(d, 13, 13, 6, 1, '#7a8fae')
    box(d, 14, 8, 4, 1, DARK)
    box(d, 21, 12, 4, 4, ROSE); box(d, 25, 13, 1, 2, ROSE); box(d, 21, 12, 4, 1, '#e89a92')
    plant = art([
        '..g..g.',
        '.gGgGg.',
        'gGgGgGg',
        '.gGgGgg',
        '..ppp.g',
        '..ppp.G',
        '..ppp.g',
        '......g',
        '......G',
        '......g'], {'g': GS, 'G': G, 'p': '#c47c54'})
    im.paste(plant, (26, 9), plant)
    save(im, 'shelves')


# -- the old picture of the house, in the old brown frame
def picture():
    im, d = new(34, 25, DARK)
    box(d, 0, 0, 34, 1, '#85604c'); box(d, 1, 1, 32, 23, SHADE)
    box(d, 2, 2, 30, 21, '#f4e3c4')
    for x in range(30):                                           # hills
        top = round(9.5 - 2 * math.sin(x / 4.7) - 1.1 * math.sin(x / 2.3 + 1))
        box(d, 2 + x, 2 + top, 1, 15 - top, GL)
    box(d, 2, 16, 30, 7, G); box(d, 2, 16, 30, 1, GL)
    box(d, 12, 6, 10, 5, DARK); box(d, 12, 8, 10, 1, SHADE)       # roof
    box(d, 13, 11, 8, 8, WOOD); box(d, 13, 13, 8, 1, DARK); box(d, 13, 16, 8, 1, DARK)
    box(d, 15, 12, 4, 4, DARK); box(d, 16, 13, 2, 2, PEACH)
    box(d, 15, 4, 4, 2, WOOD); box(d, 16, 4, 2, 2, PEACH); box(d, 15, 3, 4, 1, INK)
    d.point((18, 3), CREAM); box(d, 19, 2, 2, 1, CREAM)
    for x, w in ((5, 5), (25, 4)):                                # the two trees
        box(d, x, 12, w, 4, GS); box(d, x + 1, 11, w - 2, 1, GS)
        box(d, x + w // 2, 16, 1, 2, DARK)
    for x, y in ((20, 19), (22, 20), (25, 21), (28, 22)):
        box(d, x, y, 2, 1, LIGHT)
    save(im, 'picture')


# -- bunches hung head down from the beam
def bunches():
    r = random.Random(8)
    im, d = new(180, 17)
    kinds = [(ROSE, '#e89a92', GS), (GS, G, '#4d7540'), (LILAC, '#8a6a92', '#7f9b6a'),
             (PEACH, '#c9a05c', '#a08a55')]
    x, k = 3, 1
    while x < 172:
        a, b, stem = kinds[k % 4]
        n = r.choice((10, 11, 13))
        box(d, x + 3, 0, 1, 3, SOFT)                              # the string
        box(d, x + 2, 3, 3, 3, stem); box(d, x + 2, 4, 3, 1, SOFT)
        for j in range(6, n + 3):
            w = (3, 5, 7, 7, 7, 7, 5, 5, 3, 1)[min(9, j - 6)]
            for i in range(w):
                if j > n and r.random() < .35:
                    continue
                d.point((x + 3 - w // 2 + i, j), r.choice((a, a, b, stem if j < 9 else b)))
        x += r.choice((11, 13, 16)); k += r.choice((1, 1, 2))
    save(im, 'bunches')


def clock():
    im, d = new(19, 34)
    box(d, 2, 1, 15, 17, DARK); box(d, 1, 3, 17, 13, DARK); box(d, 4, 0, 11, 1, DARK)
    for y in range(15):
        for x in range(15):
            if math.hypot(x - 7, y - 7) <= 7.3:
                d.point((x + 2, y + 2), CREAM)
    for h in range(12):
        a = h * math.pi / 6
        d.point((round(9 + 6 * math.sin(a)), round(9 - 6 * math.cos(a))), PLUM if h % 3 == 0 else '#cbb88f')
    box(d, 5, 18, 9, 14, DARK); box(d, 6, 19, 7, 12, SHADE); box(d, 4, 32, 11, 2, DARK)
    box(d, 4, 32, 11, 1, WOOD)
    save(im, 'clock')


def broom():
    im, d = new(7, 32)
    box(d, 3, 0, 1, 21, LIGHT)
    box(d, 2, 20, 3, 2, DARK)
    for y, w in ((22, 3), (23, 5), (24, 5), (25, 5), (26, 7), (27, 7), (28, 7), (29, 7), (30, 7)):
        box(d, 3 - w // 2, y, w, 1, '#c9a05c')
    for x in (1, 3, 5):
        box(d, x, 25, 1, 6, '#a9824a')
    box(d, 0, 31, 7, 1, SHADE)
    save(im, 'broom')


# -- further out than a phone can turn: the dresser, and the writing table
def dresser():
    im, d = new(36, 58)
    box(d, 1, 0, 34, 30, DARK); box(d, 0, 0, 36, 2, WOOD); box(d, 3, 3, 30, 26, SHADE)
    for y in (11, 20, 29):
        box(d, 3, y, 30, 1, WOOD)
    def plate(cx, cy, c):
        box(d, cx - 2, cy - 3, 5, 7, CREAM); box(d, cx - 3, cy - 2, 7, 5, CREAM)
        box(d, cx - 1, cy - 1, 3, 3, c)
    for cx, c in ((7, '#7a8fae'), (15, ROSE), (23, '#7a8fae'), (29, ROSE)):
        plate(cx, 7, c)
    for x, c in ((5, ROSE), (11, SOFT), (17, '#7f9b6a'), (23, SOFT), (28, LILAC)):
        box(d, x, 16, 3, 4, c); box(d, x + 3, 17, 1, 2, c)
    box(d, 5, 24, 7, 5, '#c47c54'); box(d, 5, 24, 7, 1, LIGHT)
    box(d, 15, 23, 5, 6, SOFT); box(d, 16, 22, 3, 1, DARK)
    box(d, 23, 26, 9, 3, WOOD); box(d, 24, 25, 7, 1, '#c98d4e')   # bread
    box(d, 0, 30, 36, 2, LIGHT); box(d, 1, 32, 34, 23, WOOD)
    for x in (1, 17, 18, 34):
        box(d, x, 32, 1, 23, DARK)
    box(d, 1, 38, 34, 1, DARK); box(d, 1, 54, 34, 1, DARK)
    for x in (9, 26):
        d.point((x, 35), INK); box(d, x - 5, 41, 11, 11, '#9a684b')
    d.point((15, 46), INK); d.point((20, 46), INK)
    box(d, 2, 55, 2, 2, DARK); box(d, 32, 55, 2, 2, DARK); box(d, 1, 57, 34, 1, SHADE)
    save(im, 'dresser')


def table():
    im, d = new(44, 34)
    box(d, 0, 12, 44, 2, LIGHT); box(d, 1, 14, 42, 3, DARK)
    box(d, 17, 14, 10, 3, WOOD); d.point((22, 15), INK)
    for x in (2, 39):
        box(d, x, 17, 3, 16, DARK)
    # the month being written, open, and the ink beside it
    box(d, 12, 10, 16, 2, PLUM); box(d, 12, 9, 7, 2, CREAM); box(d, 21, 9, 7, 2, CREAM)
    box(d, 13, 8, 5, 1, CREAM); box(d, 22, 8, 5, 1, CREAM); box(d, 19, 10, 2, 1, SOFT)
    box(d, 31, 9, 3, 3, INK); box(d, 33, 3, 1, 6, SOFT); box(d, 34, 1, 1, 5, CREAM)
    box(d, 5, 7, 2, 5, CREAM); box(d, 4, 11, 4, 1, DARK); d.point((5, 6), INK)
    box(d, 12, 24, 13, 2, WOOD); box(d, 13, 26, 2, 7, DARK); box(d, 22, 26, 2, 7, DARK)
    box(d, 1, 33, 42, 1, SHADE)
    save(im, 'table')


# -- the chair again, at the size a person could sit in, and the cloak likewise
def chair():
    im, d = new(13, 24)
    box(d, 0, 0, 2, 24, DARK); box(d, 0, 0, 3, 1, DARK)
    box(d, 2, 3, 1, 2, WOOD); box(d, 2, 8, 1, 2, WOOD)
    box(d, 0, 13, 13, 2, DARK); box(d, 2, 11, 10, 2, ROSE); box(d, 2, 11, 10, 1, '#e89a92')
    box(d, 11, 15, 2, 9, DARK); box(d, 2, 19, 9, 1, WOOD)
    save(im, 'chair')


def cloak():
    im, d = new(14, 19)
    widths = [2, 4, 6, 8, 8, 9, 9, 10, 10, 11, 12, 12, 12, 13, 13, 13, 14, 14, 14]
    for y, w in enumerate(widths):
        x = (14 - w) // 2
        box(d, x, y, w, 1, PLUM)
        if y > 2:
            for fx in (4, 9):
                d.point((fx + (1 if y > 12 and fx == 9 else 0) - (1 if y > 12 and fx == 4 else 0), y), '#583550')
        if y > 4:
            d.point((6, y), '#80547a')
    box(d, 5, 1, 4, 1, LILAC)
    for x in (2, 6, 7, 11):
        im.putpixel((x, 18), (0, 0, 0, 0))
    save(im, 'cloak')


# -- the dark, with the fire and the candle taken out of it. Alpha in six steps,
#    dithered; the same either side of the hearth.
def dark():
    w, h = 640, 480                                  # x middle: hearth; row 0 is the top
    im, d = new(w, h)
    px = im.load()
    steps, foot = 7, 200                             # stage y = 0 at 200 cells up
    for y in range(h):
        up = (h - 1 - y - foot) * 2
        for x in range(w // 2):
            dx = (x + .5) * 2
            q = min(math.hypot(dx / 1.25, up - 36) / 170, math.hypot(dx, up - 116) / 135)
            t = max(0, min(1, (q - .18) / .82))
            t = t * t * (3 - 2 * t) * steps
            lo = int(t)
            lo += (BAYER[y % 4][x % 4] + .5) / 16 < (t - lo - .3) / .7
            a = round(255 * min(lo, steps) / steps)
            px[w // 2 + x, y] = px[w // 2 - 1 - x, y] = (38, 28, 62, a)
    save(im, 'dark')


for f in (wall, floor, roof, rug, hearthstone, bed, shelves, picture, bunches, clock,
          broom, dresser, table, chair, cloak, dark):
    f()
