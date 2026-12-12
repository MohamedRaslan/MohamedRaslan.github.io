p = 'src/components/CompanionStage.astro'
s = open(p).read()

old = """    function stopLoops() {
      loops.forEach((loop) => loop.stop());
      loops = [];
      [droneHappy, humanHappy, armImg].forEach((el) => {
        if (el) el.style.transform = 'none';
      });
    }"""
new = """    function stopLoops() {
      loops.forEach((loop) => loop.stop());
      loops = [];
      // motion can write one last frame after stop(); reset on the next frame
      requestAnimationFrame(() => {
        [droneHappy, humanHappy, armImg].forEach((el) => {
          if (el) el.style.transform = 'none';
        });
      });
    }"""
assert old in s
s = s.replace(old, new)

old2 = """        if (!animated) {
          el.style.opacity = '0';
          return;
        }"""
new2 = """        if (!animated) {
          el.style.opacity = '0';
          el.style.transform = 'none';
          return;
        }"""
assert old2 in s
s = s.replace(old2, new2)
open(p, 'w').write(s)
print('patched stage script')
