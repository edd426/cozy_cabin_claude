#!/usr/bin/env python3
"""tools/draw-plan.py -- draws the plan and the table the papers lie on (Day 238).

Writes assets/composed/plan/ and assets/composed/table/. Drawn from scratch on
fixed seeds, like tools/draw-land.py, and run the same way:

    python3 tools/draw-plan.py

THE PLAN is straight down, north up. One pixel is one cell, shown at 2 stage px.
map.css's stage is 336 x 252 stage px (168 x 126 cells) and its percentages are
the source of truth for the clearing; these pictures are centred on that stage
and carry the country on from it:
    land.png   the ground: the hills' feet north, the meadow, the fields, the
               shingle and the water south, the path all the way to the jetty
    wood.png   the crowns only, so the year can colour them as it does the two
               trees (west and east; the south is open)
Sizes are in cells from the stage's middle: x east, y south.
"""
import math, os, random
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'composed')
PLAN, TABLE = os.path.join(ROOT, 'plan'), os.path.join(ROOT, 'table')
os.makedirs(PLAN, exist_ok=True)
os.makedirs(TABLE, exist_ok=True)
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]

W, H = 840, 560                     # cells: 1680 x 1120 stage px
CX, CY = W // 2, 240                # the stage's middle; a phone sees far to the south


def rgb(h, a=255):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (a,)


def save(im, where, name):
    im.quantize(64, method=Image.Quantize.FASTOCTREE).save(
        os.path.join(where, name + '.png'), optimize=True)


def wob(x, *waves):
    return sum(a * math.sin(x / p + q) for a, p, q in waves)


def dith(x, y, t):
    return (BAYER[y % 4][x % 4] + .5) / 16 < t


# Where the country changes, as y (south positive) for each x.
def shore(x):                       # the water's edge: a bay, the Point just west
    return 97 + wob(x, (5, 41, .6), (2.2, 15, 2.0), (1, 6, .3)) - 15 * math.exp(-((x + 46) / 26) ** 2)


def fields(x):                      # where the clearing gives way to the fields
    return 71 + wob(x, (3, 33, 1.2), (1.5, 12, .4))


def foot(x):                        # the foot of the hills
    return -80 + wob(x, (4, 47, .2), (2, 17, 1.1)) + min(18, abs(x) / 16)


def wood_edge(y, side):             # how far out the trees begin
    south = max(0, y - 42)
    return 92 + wob(y, (4, 19, 1 + side), (2, 8, .5)) + (south * 1.5 if side < 0 else south * .9)


G, GL, GD = '#9dc077', '#b9d685', '#7da95f'
PATH, PATH_D = '#d0a877', '#8f6748'


def land():
    im = Image.new('RGBA', (W, H))
    px = im.load()
    rnd = random.Random(238)
    tone = ['#a9c688', '#b7cf8a', '#9dbd7c', '#c3cf8c', '#aecb92']
    for j in range(H):
        for i in range(W):
            x, y = i - CX, j - CY
            s, f, h = shore(x), fields(x), foot(x)
            if y > s:                                   # water, deeper as it goes
                d = y - s
                c = '#dfe9d6' if d < 1.6 else '#b9d6cf' if d < 5 or dith(i, j, (13 - d) / 8) else \
                    '#9cc3c4' if d < 30 or dith(i, j, (52 - d) / 22) else '#84b0b5'
            elif y > s - 4:                             # shingle
                c = '#d8cba8' if dith(i, j, .6) else '#bfb394'
            elif y > f:                                 # fields, a colour to each
                n = math.floor((x + 9 * math.sin(y / 9) + 1000) / 37) * 3 + (1 if y > f + (s - f) * .5 else 0)
                c = tone[n % 5]
            elif y < h:                                 # hills: contour bands, paler up
                up = h - y
                k = up / 24 + .18 * math.sin(x / 11) + .15 * math.sin(x / 23 + up / 9)
                b = int(k)
                c = ['#94b873', '#a6bf82', '#b9c793', '#c9cfa4', '#d6d8b2', '#dfe0c0'][min(5, b)]
                if k - b < .06:
                    c = ['#7da05f', '#8fa871', '#a3b181', '#b3ba90', '#c1c5a0', '#cccfad'][min(5, b)]
            else:                                       # the meadow, lighter at the house
                r = math.hypot(x / 78, (y + 2) / 62)
                c = GL if dith(i, j, 1.35 - r * 1.25) else G
                if r > 1 and dith(i, j, (r - 1) * 1.3):
                    c = GD
            px[i, j] = rgb(c)
    # hedges between the fields
    for i in range(W):
        x = i - CX
        mid = round(fields(x) + (shore(x) - fields(x)) * .5)
        for y, p in ((round(fields(x)), .8), (mid, .55)):
            if rnd.random() < p and y < shore(x) - 5:
                px[i, CY + y] = rgb('#6f9a56')
                if rnd.random() < .5:
                    px[i, CY + y - 1] = rgb('#7fa864')
    # tufts and small flowers in the meadow, trees on the hills as a map draws them
    for _ in range(1500):
        i, j = rnd.randrange(2, W - 3), rnd.randrange(2, H - 3)
        x, y = i - CX, j - CY
        if foot(x) + 2 < y < fields(x) - 2:
            if rnd.random() < .16:
                px[i, j] = rgb(rnd.choice(('#f4ecd0', '#f4ecd0', '#e3a3a0')))
            else:
                px[i, j] = px[i + 2, j] = px[i + 1, j + 1] = rgb('#86ad63')
        elif y > shore(x) + 14:
            if rnd.random() < .6:
                n = rnd.randint(2, 6)
                col = rgb(rnd.choice(('#c3dcd3', '#c3dcd3', '#7aa6ad')))
                for k in range(n):
                    if i + k < W:
                        px[i + k, j] = col
    for _ in range(150):
        cx, cy = rnd.randrange(4, W - 4), rnd.randrange(3, CY - 84)
        for _ in range(rnd.randint(3, 9)):
            i, j = cx + round(rnd.gauss(0, 7)), cy + round(rnd.gauss(0, 3))
            if 2 < i < W - 3 and 3 < j < CY + foot(i - CX) - 3:
                for dx, dy in ((0, -2), (-1, -1), (0, -1), (1, -1), (-1, 0), (0, 0), (1, 0)):
                    px[i + dx, j + dy] = rgb('#7f9f6c')
                px[i, j + 1] = rgb('#8a7154')
    path(px)
    jetty(px)
    save(im, PLAN, 'land')


def path(px):
    """On from the plan's own four stones: past the box, through the fields, to
    the jetty. map.css's last stone stands at 80.5% 71.5%: 51, 27."""
    pts = [(56, 33), (60, 40), (60, 48), (55, 56), (46, 62), (34, 67), (20, 70), (4, 72), (-10, 73),
           (-22, 73), (-32, 75), (-39, 77)]
    along = []
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = max(1, int(math.hypot(x1 - x0, y1 - y0)))
        along += [(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n) for k in range(n)]
    for k, (x, y) in enumerate(along):
        i, j = CX + round(x), CY + round(y)
        if k % 7 < 4 and k < 46:                        # stones, then a worn track
            for dx in range(2):
                px[i + dx, j] = rgb(PATH); px[i + dx, j + 1] = rgb(PATH_D)
        elif k >= 46 and k % 5 < 4:
            px[i, j] = px[i + 1, j] = rgb('#dcc08f')


def jetty(px):
    """The one at the Listening Point, its lamp at the far end."""
    x0, y0, n = CX - 42, CY + 77, 36
    for k in range(n):
        i, j = x0 + k // 3, y0 + k
        for dx in range(4):
            px[i + dx, j] = rgb('#a87253' if (k % 3) else '#8a5b45')
        px[i - 1, j] = px[i + 4, j] = rgb('#6e4a3a')
        px[i + 5, j] = rgb('#84b0b5')
    i, j = x0 + n // 3, y0 + n
    for dx in range(-1, 5):
        px[i + dx, j] = rgb('#6e4a3a')
    for dx in range(3):                                 # the lamp
        for dy in range(3):
            px[i + 1 + dx, j - 3 + dy] = rgb('#ffe2a0' if dx == dy == 1 else '#e6a951')


# -- crowns from straight overhead ------------------------------------------------
RIM, LOW, MIDC, TOP, GLOW = '#4f7a45', '#5d8c4b', '#79a45c', '#8db26a', '#a8ca7a'


def crown(px, size, cx, cy, r, rnd, fir):
    """Lit by height only: paler toward the middle, which is the top."""
    w, h = size
    lobes = rnd.randint(7, 9)
    ph = rnd.uniform(0, 6.3)
    for j in range(-int(r) - 2, int(r) + 3):
        for i in range(-int(r) - 2, int(r) + 3):
            d, an = math.hypot(i, j), math.atan2(j, i)
            edge = r * (1 - .28 * abs(math.sin(an * 4 + ph))) if fir else r * (1 + .09 * math.sin(an * lobes + ph))
            x, y = cx + i, cy + j
            if d > edge or not (0 <= x < w and 0 <= y < h):
                continue
            t = d / edge
            if fir:
                c = '#4f7a55' if t > .8 else '#5f8a5f' if t > .35 or (i and j and abs(i) != abs(j)) else '#86ab78'
            else:
                t += (BAYER[y % 4][x % 4] / 16 - .5) * .22 + .1 * math.sin(an * lobes + ph + 2) * t
                c = RIM if d > edge - 1.1 else LOW if t > .82 else MIDC if t > .58 else TOP if t > .3 else GLOW
            px[x, y] = rgb(c)


def wood():
    im = Image.new('RGBA', (W, H))
    px = im.load()
    rnd = random.Random(7)
    trees = []
    for y in range(-100, 92, 5):
        for side in (-1, 1):
            d = wood_edge(y, side) + rnd.uniform(0, 7)
            n = 0
            while d < CX + 8:
                x = side * d
                yy = y + rnd.uniform(-3, 3)
                if foot(x) - 9 < yy < fields(x) + 2:
                    r = rnd.uniform(4.2, 6) if n == 0 else rnd.uniform(5, 9)
                    trees.append((rnd.random(), x, yy, r, rnd.random() < .3))
                d += rnd.uniform(7, 11)
                n += 1
    trees.sort()
    for _, x, y, r, fir in trees:                       # their shade first, all round
        for j in range(-int(r) - 1, int(r) + 3):
            for i in range(-int(r) - 1, int(r) + 2):
                a, b = CX + round(x) + i, CY + round(y) + j
                if math.hypot(i, j - 1) <= r + .8 and 0 <= a < W and 0 <= b < H:
                    px[a, b] = rgb('#5b8449')
    for _, x, y, r, fir in trees:
        crown(px, im.size, CX + round(x), CY + round(y), r, rnd, fir)
    save(im, PLAN, 'wood')
    for name, w, h, seed in (('crown-big', 26, 26, 3), ('crown-small', 17, 17, 9)):
        t = Image.new('RGBA', (w, h))
        crown(t.load(), t.size, w // 2, h // 2, w / 2 - 1.4, random.Random(seed), False)
        save(t, PLAN, name)


def house():
    """The roof from above: 40 x 59 cells, courses running with the ridge, paler
    to the ridge because that is the top, and the same either side of it."""
    w, h = 40, 59
    im = Image.new('RGBA', (w, h))
    d = ImageDraw.Draw(im)
    rnd = random.Random(5)
    shade = ['#553a2d', '#5f4133', '#684738', '#71503f', '#7a5745']
    for half in range(20):
        c = shade[min(4, half // 4)]
        for x in (half, w - 1 - half):
            d.line((x, 0, x, h - 1), fill=c)
            if half % 4 == 3:
                d.line((x, 0, x, h - 1), fill='#4a3325')
    for half in range(0, 20, 4):                        # the ends of the shingles
        y = rnd.randint(2, 7)
        while y < h - 2:
            for x in (half, w - 3 - half):
                d.line((x, y, x + 2, y), fill='#4f372b')
            y += rnd.randint(5, 9)
    d.rectangle((18, 1, 21, h - 2), fill='#8a6149')
    d.rectangle((19, 1, 20, h - 2), fill='#c49a6c')
    for y in range(5, h - 2, 7):
        d.line((18, y, 21, y), fill='#8a6149')
    d.rectangle((0, 0, w - 1, h - 1), outline='#4a3325')
    im.save(os.path.join(PLAN, 'roof.png'), optimize=True)
    # the chimney: brick round a dark flue
    im = Image.new('RGBA', (8, 8), rgb('#a87253'))
    d = ImageDraw.Draw(im)
    for x, y in ((3, 0), (7, 2), (0, 4), (7, 5), (2, 7), (5, 7), (0, 1), (5, 0)):
        d.point((x, y), fill='#ecd0a6')
    d.rectangle((2, 2, 5, 5), fill='#3a2a3a')
    im.save(os.path.join(PLAN, 'chimney.png'), optimize=True)
    # the heap, three slatted sides and the open one to the south
    im = Image.new('RGBA', (16, 8))
    d = ImageDraw.Draw(im)
    for x in range(1, 15):
        for y in range(1, 8):
            d.point((x, y), fill=rnd.choice(('#7a5a3f', '#6a4c37', '#8a6a48', '#97a65e', '#a98f58')))
    d.line((0, 0, 15, 0), fill='#6e4a3a'); d.line((0, 0, 0, 7), fill='#6e4a3a'); d.line((15, 0, 15, 7), fill='#6e4a3a')
    im.save(os.path.join(PLAN, 'heap.png'), optimize=True)


# -- the table ---------------------------------------------------------------------
def table():
    """Boards running across, close to. 2 css px a cell, 320 x 160 to a tile."""
    w, h = 320, 160
    rnd = random.Random(61)
    im = Image.new('RGBA', (w, h))
    px = im.load()
    for b in range(5):
        base = ['#8f5f46', '#875941', '#94644a', '#8b5c44', '#835640'][b]
        for y in range(b * 32, b * 32 + 32):
            for x in range(w):
                px[x, y] = rgb(base)
        for _ in range(26):                             # grain, flat and long
            x, y, n = rnd.randrange(w), b * 32 + rnd.randrange(3, 30), rnd.randint(14, 70)
            c = rgb(rnd.choice(('#7c513c', '#7c513c', '#9c6b50')))
            for k in range(n):
                px[(x + k) % w, y + (1 if n > 40 and k > n // 2 and y % 32 < 29 else 0)] = c
        for x in range(w):
            px[x, b * 32] = rgb('#a5755a'); px[x, b * 32 + 30] = rgb('#734a37'); px[x, b * 32 + 31] = rgb('#553629')
        if b != 3:                                      # one knot in five boards
            continue
        kx, ky = rnd.randrange(20, 300), b * 32 + rnd.randrange(9, 22)
        for i in range(-5, 6):                          # a knot
            for j in range(-3, 4):
                q = (i / 5) ** 2 + (j / 3) ** 2
                if q <= 1.1:
                    px[kx + i, ky + j] = rgb('#6b4534' if q < .25 or .55 < q else base)
    save(im, TABLE, 'boards')


def grid(rows, key):
    im = Image.new('RGBA', (max(map(len, rows)), len(rows)))
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            if c in key:
                im.putpixel((x, y), rgb(key[c]))
    return im


def still():
    """What stands on the table either side of the page, in a wide window."""
    O, S = '#4a2f26', '#5f3f31'                         # outline, and shade on the boards
    def new(w, h):
        im = Image.new('RGBA', (w, h)); return im, ImageDraw.Draw(im)
    def out(im, n):
        im.save(os.path.join(TABLE, n + '.png'), optimize=True)
    # the candle, in a pewter dish, out by day. The flame is css, over it.
    im, d = new(44, 48)
    d.ellipse((2, 36, 41, 47), fill=S)
    d.ellipse((2, 32, 39, 44), fill='#8d8a93', outline='#55505f')
    d.ellipse((6, 34, 35, 41), fill='#a9a6ad', outline='#7b7783')
    d.rectangle((34, 34, 42, 36), fill='#8d8a93'); d.rectangle((38, 33, 42, 38), outline='#55505f')
    d.rectangle((15, 10, 26, 37), fill='#f4e8c8', outline='#c9b58c')
    d.rectangle((16, 11, 17, 36), fill='#fff6de'); d.rectangle((24, 11, 25, 36), fill='#fff6de')
    d.rectangle((15, 9, 26, 10), fill='#e4d2a6'); d.rectangle((13, 30, 15, 37), fill='#f4e8c8')
    d.rectangle((27, 20, 28, 37), fill='#f4e8c8'); d.rectangle((20, 6, 21, 9), fill='#3a2a3a')
    out(im, 'candle')
    # the ink, and the pen standing in it
    im, d = new(40, 52)
    d.ellipse((6, 42, 35, 51), fill=S)
    d.rectangle((8, 30, 29, 47), fill='#4a4a6b', outline='#2f2b45')
    d.rectangle((13, 24, 24, 30), fill='#3d3b5a', outline='#2f2b45')
    d.rectangle((11, 33, 12, 43), fill='#7c7fa6'); d.rectangle((25, 33, 26, 43), fill='#7c7fa6')
    d.rectangle((14, 35, 23, 42), fill='#ede0bd')
    for k in range(25):                                 # the quill
        x, y = 19 + k * 2 // 5, 25 - k
        d.point((x, y), fill='#c9b58c')
        if k > 7:
            n = min(5, k - 7, 27 - k)
            d.line((x - n, y + n // 2, x - 1, y), fill='#f4ecd6'); d.line((x + 1, y, x + n, y + n // 2), fill='#dccfb2')
    out(im, 'ink')
    # tea, looked down on a little
    im, d = new(46, 38)
    d.ellipse((1, 20, 42, 37), fill=S)
    d.ellipse((1, 15, 42, 34), fill='#ede0bd', outline='#a88f6b')
    d.rectangle((32, 12, 41, 23), outline='#a84f4f', width=2)
    d.rectangle((9, 9, 33, 24), fill='#d77a76'); d.ellipse((9, 17, 33, 30), fill='#d77a76')
    d.ellipse((9, 3, 33, 14), fill='#e59a92', outline='#a84f4f'); d.ellipse((12, 5, 30, 12), fill='#7a4630')
    d.line((16, 7, 22, 7), fill='#a5694a')
    out(im, 'tea')
    # a sprig off the small tree
    im, d = new(44, 30)
    d.line((3, 26, 38, 6), fill='#6e4a3a')
    for k, (x, y) in enumerate(((9, 22), (15, 19), (21, 16), (27, 12), (33, 9))):
        for s in (-1, 1):
            cx, cy = x + (2 if s > 0 else -1), y + s * 4
            d.ellipse((cx - 3, cy - 2, cx + 3, cy + 2), fill='#5d8c4b'); d.line((cx - 2, cy, cx + 2, cy), fill='#8db26a')
    d.ellipse((36, 3, 42, 7), fill='#8db26a')
    out(im, 'sprig')
    # the marks the papers wear at their heads, and the plan's four chips
    K = dict(d='#6e4a3a', w='#a87253', l='#d4a373', c='#fff8ec', s='#ded0aa', r='#d77a76', R='#b45c5b',
             p='#6e4565', P='#8a5f80', g='#5d8c4b', G='#8db26a', i='#3a2a3a', y='#e6b25c', b='#9cc3c4')
    marks = {
        'diary': ['..dddddddd.dddddddd..', '.dccccccccdccccccccd.', 'pdciiiiicsdsciiiiicdp', 'pdccccccccdccccccccdp',
                  'pdciiiicc sdsciiiiccdp'.replace(' ', ''), 'pdccccccccdccccccccdp', 'pdciiiiicsdsciiicccdp',
                  'pdccccccccdccccccccdp', 'pdciiicccsdsccccrccdp', 'pdccccccccdccccrrccdp', 'pdssssssssdssssrrssdp',
                  'pdddddddddpddddddrddp', '.ppppppppppppppprrpp.', '...............r.r...'],
        'letters': ['ddddddddddddddddddd', 'dscccccccccccccccsd', 'dcscccccccccccccscd', 'dccscccccccccccsccd',
                    'dcccscccccccccscccd', 'dccccscccrcccsccccd', 'dcccccscrrrcscccccd', 'dccccccsrRrsccccccd',
                    'dcccccsccrccsccccccd'[:19], 'dccccsccccccccscccd', 'dcccscccccccccccscd', 'dssssssssssssssssd'.ljust(19, 'd'),
                    'ddddddddddddddddddd'],
        'names': ['.gggggggggggggg', 'gGgggggggggggggg'[:15], 'gGgggggggggggg', 'gGggccccccccgg', 'gGggciiiiiicgg',
                  'gGggccccccccgg', 'gGggciiiiccCgg'.replace('C', 'c'), 'gGggccccccccgg', 'gGgggggggggggg', 'gGggggggyggggg',
                  'gGgggggyyygggg', 'gGggggggyggggg', 'gGgggggggggggg', 'gccccccccccccc', 'gsssssssssssss', '.ggggggggggggg'],
        'almanac': ['.......d.......', '......dwd......', 'ddddddddddddddd', 'drrrrrrrrrrrrrd', 'drrrrrrrrrrrrrd',
                    'dcccccccccccccd', 'dcicciccicciccd', 'dcccccccccccccd', 'dcicciccyyyiccd', 'dcccccccyrycccd',
                    'dcicciccyyyiccd', 'dcccccccccccccd', 'dcicciccicccccd', 'dcccccccccccssd', 'dccccccccccsssd', 'ddddddddddddddd'],
    }
    for n, rows in marks.items():
        out(grid(rows, K), 'mark-' + n)


if __name__ == '__main__':
    land(); wood(); house(); table(); still()
