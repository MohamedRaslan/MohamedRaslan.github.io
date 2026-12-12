import collections

files = {
    'humanoid-happy': ('/tmp/humanoid-happy-90fdf119.png.raw', 520, 640),
    'drone-happy': ('/tmp/drone-happy-cc5652db.png.raw', 480, 400),
    'mr-logo': ('/tmp/mr-logo-859c34f6.png.raw', 512, 512),
    'robotic-arm-cute': ('/tmp/robotic-arm-cute-717ecf70.png.raw', 560, 560),
}

for name, (path, w, h) in files.items():
    d = open(path, 'rb').read()

    def px(x, y):
        i = (y * w + x) * 4
        return tuple(d[i:i + 4])

    mid = h // 2
    row = [px(x, mid) for x in range(0, w, max(1, w // 16))]
    print('==', name, w, h)
    print('  mid row:', [(c[0], c[1], c[2], c[3]) for c in row])

    counts = collections.Counter()
    for y in range(0, h, 4):
        for x in range(0, w, 4):
            r, g, b, a = px(x, y)
            if a > 200:
                counts[(r // 8 * 8, g // 8 * 8, b // 8 * 8)] += 1
    print('  top opaque colours:', counts.most_common(4))
    print('  probe(4%,12%):', px(int(w * 0.04), int(h * 0.12)))
    print('  probe(50%,4%):', px(w // 2, int(h * 0.04)))
