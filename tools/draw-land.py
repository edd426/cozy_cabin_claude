#!/usr/bin/env python3
"""tools/draw-land.py -- draws the country round the clearing (Day 235).

Writes the strips in assets/composed/land/. Drawn from scratch: every shape is
placed by the numbers here, on a fixed seed, so a run always gives the same
files. One pixel is one cell; world.css shows a cell at 2 stage px, the house's
own cell. x = 0 is the middle of the house, and the strips are centred on it.

    python3 tools/draw-land.py

It has no part in the build. Run it when a number changes, and commit the PNGs.
"""
import math, os, random
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'composed', 'land')
W = 640                      # cells; 1280 stage px, so it never repeats on a real screen


def rgb(h, a=255):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (a,)


def save(im, name):
    im.quantize(64, method=Image.Quantize.FASTOCTREE).save(
        os.path.join(OUT, name + '.png'), optimize=True)


# -- skies: 4 cells wide, bottom row on the horizon, ordered-dithered bands ---
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def sky(name, stops, h=240, band=11):
    """stops: (cells above the horizon, colour), low to high."""
    im = Image.new('RGBA', (4, h))
    px = im.load()

    def at(y):
        for (y0, c0), (y1, c1) in zip(stops, stops[1:]):
            if y <= y1:
                t = max(0, (y - y0) / (y1 - y0))
                return tuple(round(a + (b - a) * t) for a, b in zip(rgb(c0), rgb(c1)))
        return rgb(stops[-1][1])
    for up in range(h):
        k = up / band
        lo, f = int(k), k - int(k)
        f = max(0, min(1, (f - .55) / .45))        # flat, then a dithered seam
        for x in range(4):
            on = (BAYER[up % 4][x] + .5) / 16 < f
            px[x, h - 1 - up] = at((lo + (1 if on else 0)) * band)
    save(im, 'sky-' + name)


# -- hills: a run of sines whose periods divide W, so the strip closes on itself
def ridge(x, base, waves):
    return base + sum(a * math.sin(2 * math.pi * (n * x / W + p)) for a, n, p in waves)


def hills(name, h, base, waves, body, crest, low, specks=None, seed=1):
    im = Image.new('RGBA', (W, h))
    px = im.load()
    rnd = random.Random(seed)
    top = [max(1, round(ridge(x - W / 2, base, waves))) for x in range(W)]
    for x in range(W):
        for up in range(min(h, top[x])):
            d = top[x] - up
            c = crest if d <= 1 else body
            if up < 6 and BAYER[up % 4][x % 4] / 16 < (6 - up) / 7:
                c = low
            px[x, h - 1 - up] = rgb(c)
    if specks:
        colour, clumps = specks
        for _ in range(clumps):                     # far trees, in drifts
            cx, n = rnd.randrange(W), rnd.randrange(4, 15)
            cu = rnd.uniform(.15, .8)
            for _ in range(n):
                x = (cx + round(rnd.gauss(0, 7))) % W
                up = int(top[x] * cu + rnd.gauss(0, 1.2))
                s = rnd.choice((2, 3, 3, 4))
                for j in range(s):                  # a small upright, wider at the foot
                    for i in range(-(1 if j < s - 2 else 0), 2 if j < s - 2 else 1):
                        if 0 <= up + j < min(h, top[(x + i) % W] + 2):
                            px[(x + i) % W, h - 1 - up - j] = rgb(colour)
    save(im, name)


# -- the wood: round crowns and tall ones, the yard's own two trees grown wild --
INK, DEEP, MID, LEAF, HIGH = '#5a5f86', '#5f7a79', '#6e967c', '#97bb8e', '#aed499'
BARK, BARK_L = '#90625d', '#b98a68'


def crown(px, size, cx, foot, w, h, rnd, far, fir=False, core=.3):
    """A crown on a trunk. Shaded by height only: there is no sun to have a side."""
    ww, hh = size
    trunk = max(2, h // (9 if fir else 6))
    tw = max(1, w // 11)
    top, bot = foot - h, foot - trunk + 1

    def put(x, y, c):
        if 0 <= y < hh:
            px[int(x) % ww, int(y)] = rgb(c)
    for y in range(bot - 3, foot + 1):
        for x in range(-tw, tw + 1):
            put(cx + x, y, BARK if abs(x) == tw or far else BARK_L)
    mask = set()
    if fir:                                         # skirts, each wider than the last
        tiers = max(3, h // 7)
        for y in range(top, bot + 1):
            t = (y - top) / max(1, bot - top)
            step = (t * tiers) % 1
            half = w / 2 * (.12 + .88 * t) * (.62 + .38 * step)
            for x in range(-round(half), round(half) + 1):
                mask.add((x, y))
    else:                                           # a heap of leaf: clumps round an egg
        ry, mid = (bot - top) / 2, (bot + top) / 2
        clumps = [(0, mid, w * .36, ry * .8)]
        n = max(7, w // 3)
        for i in range(n):
            an = 2 * math.pi * (i + rnd.uniform(-.3, .3)) / n
            r = max(2.0, w * rnd.uniform(.15, .23))
            clumps.append((math.cos(an) * (w / 2 - r), mid + math.sin(an) * (ry - r), r, r))
        for x0, y0, a, b in clumps:
            for y in range(int(y0 - b), int(y0 + b) + 1):
                for x in range(int(x0 - a), int(x0 + a) + 1):
                    if ((x - x0) / a) ** 2 + ((y - y0) / b) ** 2 < 1:
                        mask.add((x, y))
        lit = clumps[1:]
    ramp = ([DEEP, MID, MID, LEAF] if fir else [DEEP, MID, LEAF, HIGH])
    for x, y in mask:
        t = 1 - (y - top) / max(1, bot - top)
        if not fir:                                 # each clump is paler at its own top
            own = [1 - (y - (y0 - b)) / (2 * b) for x0, y0, a, b in lit
                   if ((x - x0) / a) ** 2 + ((y - y0) / b) ** 2 < 1]
            t = t * .62 + (max(own) if own else core) * .38
        t += (BAYER[y % 4][abs(x) % 4] / 16 - .5) * .1
        c = ramp[0 if t < .27 else 1 if t < .5 else 2 if t < .8 else 3]
        if any(q not in mask for q in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1))):
            c = DEEP if far or t > .45 else INK
        put(cx + x, y, c)


def wood(name, seed, edge, up=70, down=34, gap=()):
    """The wood's edge, coming nearer (lower and larger) the further out it is.
    edge: cells from the house's middle where it begins. gap: sides left open."""
    im = Image.new('RGBA', (W, up + down))
    px = im.load()
    rnd = random.Random(seed)
    trees = []
    for side in (-1, 1):
        if side in gap:
            continue
        for row, (near, step) in enumerate(((0, 7), (.5, 11), (1, 15))):
            d = edge + row * 18
            while d < W / 2:
                far_out = min(1, (d - edge) / 90)
                foot = up + 1 + round(near * far_out * 26 + rnd.uniform(0, 2))
                h = round(13 + 15 * near + 13 * far_out + rnd.uniform(-3, 5))
                kind = rnd.random()
                fir = kind < .34
                if fir:
                    h = round(h * 1.22)
                w = round(h * (.5 if fir else .62 if kind < .5 else .95))
                trees.append((foot, side * d, w, h, row == 0, fir))
                d += step * rnd.uniform(.7, 1.25)
    trees.sort(key=lambda t: t[0])
    for foot, x, w, h, far, fir in trees:
        cx = round(W / 2 + x)
        for i in range(-w // 2, w // 2 + 1):        # its own shade on the grass
            for j in (0, 1):
                y = foot + j
                if y < up + down and abs(i) < w / 2 - j * 2 and foot > up + 2:
                    px[(cx + i) % W, y] = rgb('#6b9455')
        crown(px, im.size, cx, foot, w, h, rnd, far, fir)
    save(im, name)


def wood_west(seed=8, up=52, down=14):
    """The west side of the wood, seen across the clearing from the door side.
    North is on the right there, so it runs into the hills; to the south it thins
    out and stops, because south is open. Three rows since Day 237: the clearing
    is deep, and a wood with one row of feet stood like a hedge."""
    im = Image.new('RGBA', (W, up + down))
    rnd = random.Random(seed)
    trees = []
    for near, start, step in ((0, -92, 7), (.5, -70, 13), (1, -58, 21)):
        x = start
        while x < W / 2:
            thin = max(0, (-34 - x) / 56)           # the southern end gives out
            h = round((17 + 9 * near + rnd.uniform(-3, 6)) * (1 - .45 * thin))
            fir = rnd.random() < .36
            foot = up + 1 + round(near * 9 + (rnd.uniform(-1, 2) if near else 0))
            trees.append((foot, x, round(h * (.5 if fir else 1.0)),
                          round(h * (1.2 if fir else 1)), near == 0, fir))
            x += rnd.uniform(.7, 1.3) * step * (1 + 1.6 * thin)
    rnd.shuffle(trees)
    trees.sort(key=lambda t: t[0])
    px = im.load()
    for foot, x, w, h, far, fir in trees:
        cx = round(W / 2 + x)
        if not far:
            for i in range(-w // 2, w // 2 + 1):
                for j in (0, 1):
                    if foot + j < up + down and abs(i) < w / 2 - j * 2:
                        px[(cx + i) % W, foot + j] = rgb('#6b9455')
        crown(px, im.size, cx, foot, w, h, rnd, far, fir, .72)
    save(im, 'wood-west')


def wood_deep(seed=17, up=84, down=52):
    """Inside the wood, for the page that is not there (404.html, Day 239): the
    same trees with no clearing in them, four rows, the near ones further apart."""
    im = Image.new('RGBA', (W, up + down))
    px = im.load()
    rnd = random.Random(seed)
    for row, (foot0, h0, step) in enumerate(((up, 34, 8), (up + 9, 42, 17), (up + 24, 54, 33), (up + 42, 74, 74))):
        trees, x = [], rnd.uniform(0, step)
        while x < W - step * .5:
            fir = rnd.random() < (.5 if row < 2 else .93)
            h = round(h0 * rnd.uniform(.85, 1.15) * (1.15 if fir else .9))
            trees.append((foot0 + round(rnd.uniform(0, 2 + row * 2)), round(x), round(h * (.5 if fir else .8)), h, fir))
            x += step * rnd.uniform(.75, 1.3)
        for foot, x, w, h, fir in sorted(trees):
            if row:
                for i in range(-w // 2, w // 2 + 1):
                    for j in (0, 1, 2):
                        if foot + j < up + down and abs(i) < w / 2 - j * 2:
                            px[(x + i) % W, foot + j] = rgb('#6b9455')
            crown(px, im.size, x, foot, w, h, rnd, row == 0, fir, .72)
    save(im, 'wood-deep')


# -- the country south and west (Day 237) --------------------------------------
# South is where the path goes, and what it goes to is water: the shore at the
# Listening Point is down there. From the garden you see it over the roof, all
# the way across. From the door it is only the left-hand end of the picture,
# and the hills are the right-hand end, coming round from the north.
WATER, WATER_L, WATER_D = '#9cc3c4', '#c3dcd3', '#84b0b5'
SHORE_FAR, SHORE_FAR_L = '#b3c6b8', '#c3d1bd'


def strip(h):
    im = Image.new('RGBA', (W, h))
    return im, im.load()


def smooth(t):
    t = max(0, min(1, t))
    return t * t * (3 - 2 * t)


def fill(px, h, top, body, crest, low=None, lowrows=6):
    for x in range(W):
        for up in range(min(h, max(0, top[x]))):
            c = crest if top[x] - up <= 1 else body
            if low and up < lowrows and BAYER[up % 4][x % 4] / 16 < (lowrows - up) / (lowrows + 1):
                c = low
            px[x, h - 1 - up] = rgb(c)


def water(name, h, level, cover, seed):
    """level: rows up to the far edge. cover(x): how much of it is there, 0 or 1."""
    im, px = strip(h)
    gl, gpx = strip(h)
    rnd = random.Random(seed)
    for x in range(W):
        if not cover(x - W / 2):
            continue
        for up in range(level):
            c = WATER_L if up >= level - 1 else WATER
            if up in (level - 2, level - 3) and BAYER[up % 4][x % 4] < 7:
                c = WATER_L
            px[x, h - 1 - up] = rgb(c)
    for _ in range(110):                            # dashes lying flat, longer nearer
        x, up = rnd.randrange(W), rnd.randrange(1, level - 1)
        n = rnd.randint(2, 3 + (level - up) // 2)
        dark = rnd.random() < .5
        for i in range(n):
            if cover((x + i) % W - W / 2):
                if dark:
                    px[(x + i) % W, h - 1 - up] = rgb(WATER_D)
                else:
                    gpx[(x + i) % W, h - 1 - up] = rgb('#eef2e0')
    save(im, name)
    save(gl, name + '-glint')


def trees_on(px, h, top, n, seed, colour='#84a676', keep=lambda x: True):
    rnd = random.Random(seed)
    for _ in range(n):
        cx, k, cu = rnd.randrange(W), rnd.randrange(3, 10), rnd.uniform(.25, .9)
        for _ in range(k):
            x = (cx + round(rnd.gauss(0, 5))) % W
            if not keep(x - W / 2) or top[x] < 3:
                continue
            up, s = max(0, int(top[x] * cu)), rnd.choice((1, 2, 2, 3))
            for j in range(s):
                for i in range(-(1 if j < s - 1 else 0), 2 if j < s - 1 else 1):
                    if 0 <= up + j < h:
                        px[(x + i) % W, h - 1 - up - j] = rgb(colour)


def south():
    h = 26
    # the far shore: low and blue, nobody's
    im, px = strip(h)
    fill(px, h, [round(ridge(x - W / 2, 17.5, [(2.6, 3, .30), (1.8, 7, .12), (.8, 15, .5)])) for x in range(W)],
         SHORE_FAR, SHORE_FAR_L)
    save(im, 'south-far')
    water('south-water', h, 14, lambda x: True, 31)
    # the near land, going down to it in low fields, with the path let into it
    im, px = strip(h)
    top = [max(3, round(ridge(x - W / 2, 6.3, [(1.8, 4, .05), (1.4, 9, .42), (.6, 21, .2)]))) for x in range(W)]
    fill(px, h, top, '#a9c688', '#bdd598', '#9bbb79', 4)
    rnd = random.Random(12)
    for _ in range(34):                             # hedges between the fields
        x, up = rnd.randrange(W), rnd.randrange(1, 5)
        for i in range(rnd.randint(5, 16)):
            q = (x + i) % W
            if up < top[q] - 1:
                px[q, h - 1 - up] = rgb('#84a676')
                if rnd.random() < .3:
                    px[q, h - 2 - up] = rgb('#7a9d70')
    trees_on(px, h, top, 16, 14, '#7a9d70')
    # The path. It leaves the clearing past the box, on the east (the left here),
    # crosses behind the house and goes down to the water on the right.
    for x, up in ((-34, 0), (-32, 0), (-31, 1), (-29, 1), (-28, 2), (-26, 2), (27, 1), (29, 1), (30, 2), (32, 2),
                  (33, 3), (35, 3), (36, 4), (37, 4), (38, 5)):
        for i in (0, 1):
            q = W // 2 + x + i
            if up < top[q]:
                px[q, h - 1 - up] = rgb('#d9b98a')
    save(im, 'south-near')


def west():
    h = 52
    left = lambda x: x < -52
    def run(base, rise, at, wide, waves):
        out = []
        for i in range(W):
            x = i - W / 2
            out.append(round(base * smooth((x + 74) / 40) + rise * smooth((x - at) / wide)
                             + smooth((x + 60) / 60) * ridge(x, 0, waves)))
        return out
    im, px = strip(h)
    shore = [round(ridge(i - W / 2, 16.5, [(1.6, 5, .2), (1, 11, .4)])) if left(i - W / 2) else 0 for i in range(W)]
    fill(px, h, shore, SHORE_FAR, SHORE_FAR_L)
    far = run(19, 24, -20, 150, [(3, 5, .1), (2, 9, .6), (1, 17, .3)])
    fill(px, h, far, '#ccd0a6', '#d6d8b0', '#d6d5ac')
    save(im, 'west-far')
    water('west-water', h, 13, left, 33)
    im, px = strip(h)
    mid = run(12, 20, 20, 130, [(3, 4, .4), (1.6, 11, .1)])
    fill(px, h, mid, '#b4c896', '#c0d2a0', '#bccd9b')
    trees_on(px, h, mid, 30, 6, '#9fb98a')
    save(im, 'west-mid')
    im, px = strip(h)
    near = [max(round(ridge(i - W / 2, 5, [(1.4, 6, .3), (1, 13, .1)])), v) for i, v in
            enumerate(run(8, 9, 40, 110, [(2, 6, .2), (1, 15, .7)]))]
    fill(px, h, near, '#a2bd82', '#adc78c', '#abc98a')
    trees_on(px, h, near, 40, 9, '#84a676')
    save(im, 'west-near')


# -- two things that stand near enough to touch ------------------------------
WOOD, WOOD_D, WOOD_L, PATH, EDGE = '#a87253', '#6e4a3a', '#c49a6c', '#c49a6c', '#4a352b'
RIME, RIME_H = '#d9dbd6', '#c9cfcb'


def grid(name, rows, key):
    im = Image.new('RGBA', (max(map(len, rows)), len(rows)))
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            if c in key:
                im.putpixel((x, y), rgb(key[c]))
    im.save(os.path.join(OUT, name + '.png'), optimize=True)
    return im


def box_end():
    """The post box from the east: its round-topped end, the door hanging in it,
    and the staff at this end of it. The cloth streams toward you, so it is only
    as wide as its own fold."""
    rows = [
        '...........s....',
        '..........ss....',
        '.........rrs....',
        '.........Rrs....',
        '.........rrs....',
        '.........RRs....',
        '...........s....',
        '.....dddddds....',
        '...ddLLLLLLdd...',
        '..dLLWWWWWWsLd..',
        '.dLWWddddddsWWd.',
        '.dWWdWWWWWWsdWd.',
        '.dWdWWWWWWWsWdd.',
        '.dWdWWWWWWWsWdd.',
        '.dWdWWWkkWWWWdd.',
        '.dWdWWWkkWWWWdd.',
        '.dWdWWWWWWWWWdd.',
        '.dWdddddddddddd.',
        '.dWWWWWWWWWWWWd.',
        '.dddddddddddddd.',
        '..eeeeeeeeeeee..',
    ] + ['......dWWd......'] * 15 + [
        '.....gdWWdg.....',
        '....gggddgggg...',
        '.....ggggggg....',
    ]
    im = grid('box-end', rows, dict(s=WOOD_D, d=WOOD_D, W=WOOD, L=WOOD_L, r='#e08a86', R='#c96f6c',
                                    k='#e6c36a', e=EDGE, g='#6b9455'))
    # hoar on every cell of wood with nothing over it, and not on the cloth
    f = Image.new('RGBA', im.size)
    wood = {rgb(WOOD_D), rgb(WOOD), rgb(WOOD_L)}
    for x in range(im.width):
        for y in range(20):
            if im.getpixel((x, y))[3]:
                if im.getpixel((x, y)) in wood:
                    f.putpixel((x, y), rgb(RIME))
                    if 7 < y < 11 and 2 < x < 13:
                        f.putpixel((x, y + 1), rgb(RIME_H))
                break
    f.save(os.path.join(OUT, 'box-end-rime.png'), optimize=True)


def heap(seed=3):
    """The heap: turf, haulm and leaves between three slatted sides. It is warm in
    the middle, so its sides take the frost and it does not."""
    w, h = 30, 20
    rnd = random.Random(seed)
    im = Image.new('RGBA', (w, h))
    px = im.load()
    for x in range(3, w - 3):
        t = (x - w / 2 + .5) / (w / 2 - 3)
        top = round(3 + 5 * t * t + rnd.uniform(-.6, .6))
        for y in range(top, h - 1):
            c = rnd.choice(('#7a5a3f', '#7a5a3f', '#6a4c37', '#8a6a48', '#6a4c37'))
            if y == top:
                c = rnd.choice(('#a98f58', '#8a6a48', '#97a65e'))
            elif rnd.random() < .10:
                c = rnd.choice(('#c2a565', '#7f9a58', '#b98a68'))
            px[x, y] = rgb(c)
    frost = Image.new('RGBA', (w, h))
    for y in (9, 13, 17):                           # three slats across the front
        for x in range(1, w - 1):
            px[x, y] = rgb(WOOD_L)
            px[x, y + 1] = rgb(WOOD)
            frost.putpixel((x, y), rgb(RIME_H if y > 9 else RIME))
    for x0 in (0, w - 3):
        for y in range(5, h):
            for i in range(3):
                px[x0 + i, y] = rgb(WOOD_D if i != 1 else WOOD)
        for i in range(3):
            frost.putpixel((x0 + i, 5), rgb(RIME))
    im.save(os.path.join(OUT, 'heap.png'), optimize=True)
    frost.save(os.path.join(OUT, 'heap-rime.png'), optimize=True)


# -- the meadow: tussocks larger and further apart the nearer they are ---------
def meadow(seed=5, w=320, h=100):
    grass, bloom = Image.new('RGBA', (w, h)), Image.new('RGBA', (w, h))
    g, b = grass.load(), bloom.load()
    rnd = random.Random(seed)

    def dot(p, x, y, c, a=255):
        if 0 <= y < h:
            p[x % w, y] = rgb(c, a)
    for _ in range(46):                             # broad soft patches, lying flat
        cx, cy = rnd.randrange(w), rnd.randrange(3, h)
        k = .35 + cy / h
        rx, ry = rnd.uniform(9, 24) * k, rnd.uniform(1.2, 3.2) * k
        c = rnd.choice(('#98bd74', '#84a962', '#98bd74'))
        for y in range(int(cy - ry), int(cy + ry) + 1):
            for x in range(int(cx - rx), int(cx + rx) + 1):
                q = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2
                if q < .7 or (q < 1 and BAYER[y % 4][x % 4] < 8):
                    dot(g, x, y, c)
    y = 2.0
    while y < h:
        near = y / h
        for _ in range(int(20 - 9 * near)):
            x, yy = rnd.randrange(w), int(y + rnd.uniform(-2, 2))
            s = 1 if near < .12 else 2 if near < .5 else 3
            dark, pale = '#729c55', '#abce7d'
            if s == 1:
                dot(g, x, yy, dark)
                dot(g, x + 1, yy, dark)
            else:                                   # a tussock: blades leaning apart
                for i in range(s):
                    dot(g, x, yy - i, dark)
                    dot(g, x - 1 - (i > 0), yy - i, dark if i < s - 1 else pale)
                    dot(g, x + 1 + (i > 0), yy - i, dark if i < s - 1 else pale)
        for _ in range(4):
            x, yy = rnd.randrange(w), int(y + rnd.uniform(-2, 2))
            c = rnd.choice(('#fff8ec', '#fff8ec', '#f3d27c', '#e79a93'))
            dot(b, x, yy, c)
            if near > .35:                          # near enough to have petals
                dot(b, x + 1, yy, c)
                dot(b, x, yy + 1, '#5d8c4b')
        y += 3 + 3 * near
    save(grass, 'meadow')
    save(bloom, 'meadow-bloom')


# -- the grass at your feet ----------------------------------------------------
def feet(seed=11, w=320, h=20):
    im = Image.new('RGBA', (w, h))
    px = im.load()
    rnd = random.Random(seed)

    def lay(n, lo, hi, c, tip):
        for _ in range(n):
            x, t = rnd.randrange(w), rnd.randint(lo, hi)
            swell = .72 + .28 * math.sin(2 * math.pi * 5 * x / w)
            t, bend = max(2, round(t * swell)), rnd.choice((-1, 0, 1))
            for up in range(t):
                xx = x + (bend if up > t * .6 else 0)
                px[xx % w, h - 1 - up] = rgb(tip if up == t - 1 else c)
    lay(260, 5, 12, '#5d8c4b', '#729c55')
    lay(300, 3, 9, '#6f9c55', '#8db26a')
    for _ in range(22):                             # a few gone to seed
        x, t = rnd.randrange(w), rnd.randint(7, 11)
        for up in range(t):
            px[x, h - 1 - up] = rgb('#7f9a58')
        for up in range(t, min(h, t + 2)):
            px[x, h - 1 - up] = rgb('#e6d3a0')
    lay(330, 2, 5, '#7ba75d', '#9cc274')
    save(im, 'feet')



# -- the lamp's light: warm on nothing, for a screen blend ---------------------
def pool(n=72):
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    px = im.load()
    for y in range(n):
        for x in range(n):
            d = math.hypot(x + .5 - n / 2, y + .5 - n / 2) / (n / 2)
            d += (BAYER[y % 4][x % 4] / 16 - .5) * .12
            a = 170 if d < .11 else 118 if d < .2 else 84 if d < .36 else 54 if d < .54 else 28 if d < .74 else 12 if d < .93 else 0
            px[x, y] = (255, 178, 92, a)
    im.save(os.path.join(OUT, 'lamp-pool.png'), optimize=True)

# -- the front window after dark (Day 239) ------------------------------------
# The fire is on the east side of the column, so from the front its light comes
# round the brick from the right. Over the night wash: the brick lit, course by
# course, then what falls out of the window on the sill, the planks and the grass.
WL_W, WL_H, WL_X, WL_Y = 64, 64, 23, 8       # the glass (18 x 20) stands at X, Y


def window_light():
    im = Image.new('RGBA', (WL_W, WL_H))
    px = im.load()
    lit = ['#b9754f', '#cf8a55', '#e6a45c', '#f7c271', '#ffd98c']
    joint = '#8f5237'
    for y in range(WL_H):
        for x in range(WL_W):
            gx, gy = x - WL_X, y - WL_Y
            b = (BAYER[y % 4][x % 4] + .5) / 16
            if 2 <= gx < 16 and 2 <= gy < 18:
                cx, cy = gx - 2, gy - 2
                if cx in (6, 7) or cy == 7:
                    continue                                       # the bars stay dark
                course = cy // 4
                if cy % 4 == 3 or (cx + (4 if course % 2 else 0)) % 8 == 0:
                    px[x, y] = rgb(joint)
                    continue
                k = cx / 13 * 3.2 + cy / 15 * .9                   # east, and low
                px[x, y] = rgb(lit[min(4, int(k + b * .9))])
                continue
            # the spill: a fan below the sill, and a little round the frame
            dx = gx - 8.5
            if gy >= 18:
                d = gy - 18
                half = 8 + d * .62
                a = .46 * (1 - d / 38) * (1 - max(0, abs(dx) - half + 5) / 7)
            else:
                out = max(0, abs(dx) - 8, -gy)
                a = .30 * (1 - out / 7)
            a = int(max(0, a) * 10 + b) / 10                       # stepped, and dithered
            if a > 0:
                px[x, y] = rgb('#ffb45e', int(255 * min(.5, a)))
    im.save(os.path.join(OUT, 'window-light.png'), optimize=True)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    sky('day',   [(0, '#f3d3a4'), (17, '#f4e3c4'), (44, '#dde4d1'), (84, '#b9d5d2')])
    sky('dawn',  [(0, '#fbe0b4'), (22, '#f4c6b0'), (60, '#d9b4bd'), (125, '#a7a3c2')])
    sky('dusk',  [(0, '#fbdc92'), (20, '#f2b880'), (52, '#dc9488'), (90, '#ab84a2'), (135, '#7c79a6')])
    sky('night', [(0, '#8a7ea6'), (24, '#69679a'), (66, '#4b4d87'), (130, '#363a70')])
    # looking north from the bench: the hills at the clearing's back
    hills('north-far', 44, 25, [(6, 2, .10), (5, 5, .62), (2.5, 9, .3)], '#ccd0a6', '#d6d8b0', '#d6d5ac')
    hills('north-mid', 34, 16, [(5, 3, .55), (4, 7, .15), (1.5, 13, .4)], '#b4c896', '#c0d2a0', '#bccd9b',
          ('#9fb98a', 26), 3)
    hills('north-near', 22, 8, [(3, 4, .85), (2.5, 9, .5), (1, 17, .1)], '#a2bd82', '#adc78c', '#abc98a',
          ('#84a676', 34), 4)
    wood('wood-front', 21, 64)
    wood_west()
    wood_deep()
    south()
    west()
    box_end()
    heap()
    meadow()
    feet()
    pool()
    window_light()
