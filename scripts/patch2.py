p = 'src/components/CompanionStage.astro'
s = open(p).read()

old = """    function stopLoops() {
      loops.forEach((loop) => loop.stop());
      loops = [];
      [droneHappy, humanHappy, armImg].forEach((el) => {
        if (el) el.style.transform = '';
      });
    }"""
new = """    function resetTransforms() {
      requestAnimationFrame(() => {
        [droneHappy, humanHappy, armImg].forEach((el) => {
          if (el) el.style.transform = 'none';
        });
        if (beam) {
          beam.style.transform = 'rotate(0deg)';
          beam.style.opacity = '0.28';
        }
      });
    }

    function stopLoops() {
      loops.forEach((loop) => loop.stop());
      loops = [];
      resetTransforms();
    }"""
assert old in s
s = s.replace(old, new)

old2 = """    function stopBeam() {
      beamLoop?.stop();
      beamLoop = null;
      if (beam) {
        beam.style.transform = 'rotate(0deg)';
        beam.style.opacity = '0.28';
      }
    }"""
new2 = """    function stopBeam() {
      beamLoop?.stop();
      beamLoop = null;
      if (beam) {
        beam.style.transform = 'rotate(0deg)';
        beam.style.opacity = '0.28';
        requestAnimationFrame(() => {
          if (beam) beam.style.transform = 'rotate(0deg)';
        });
      }
    }"""
assert old2 in s
s = s.replace(old2, new2)
open(p, 'w').write(s)
print('stage script patched')

p2 = 'src/styles/global.css'
c = open(p2).read()
oldc = """.card-bottom {
  top: 302px;
  left: 232px;"""
newc = """.card-bottom {
  top: 318px;
  left: 196px;"""
assert oldc in c
c = c.replace(oldc, newc)
open(p2, 'w').write(c)
print('css patched')
