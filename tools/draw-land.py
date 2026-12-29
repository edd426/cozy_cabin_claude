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


def crown(px, size, cx, foot, w, h, rnd, far, fir=False):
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
            t = t * .62 + (max(own) if own else .3) * .38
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


def wood_west(seed=8, up=44):
    """The west side of the wood, seen across the clearing from the door side.
    North is on the right there, so it runs into the hills; to the south it thins
    out and stops, because south is open."""
    im = Image.new('RGBA', (W, up + 2))
    rnd = random.Random(seed)
    trees, x = [], -96
    while x < W / 2:
        thin = max(0, (-40 - x) / 56)               # the southern end gives out
        h = round((17 + rnd.uniform(-3, 6)) * (1 - .45 * thin))
        fir = rnd.random() < .36
        trees.append((x, round(h * (.5 if fir else 1.0)), round(h * (1.2 if fir else 1)), fir))
        x += rnd.uniform(5, 9) * (1 + 1.6 * thin)
    rnd.shuffle(trees)
    for x, w, h, fir in trees:
        crown(im.load(), im.size, round(W / 2 + x), up + 1, w, h, rnd, True, fir)
    save(im, 'wood-west')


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
    meadow()
    feet()
    pool()
