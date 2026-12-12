p = 'src/styles/global.css'
s = open(p).read()

block = """

/* ------------------------------------------------------------------
   Choreography v2 — scanner, bloom, check, driven from the stage script
   ------------------------------------------------------------------ */
.scanner-beam {
  background: none;
  filter: none;
  opacity: 0;
  transform-origin: 50% 0%;
  will-change: transform, opacity;
}

.scanner-cone {
  position: absolute;
  inset: 0;
  background: conic-gradient(
    from 150deg at 50% 0%,
    transparent 0deg,
    rgba(56, 189, 248, 0.05) 8deg,
    rgba(56, 189, 248, 0.24) 22deg,
    rgba(56, 189, 248, 0.52) 29deg,
    transparent 31deg
  );
  filter: blur(7px);
}

.scanner-edge {
  position: absolute;
  left: 50%;
  top: 0;
  width: 2px;
  height: 100%;
  margin-left: -1px;
  transform: rotate(29deg);
  transform-origin: top center;
  background: linear-gradient(
    to bottom,
    rgba(186, 230, 253, 0.95),
    rgba(56, 189, 248, 0.28) 55%,
    transparent
  );
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.75);
}

.stage[data-state="bug"] .scanner-cone {
  background: conic-gradient(
    from 150deg at 50% 0%,
    transparent 0deg,
    rgba(245, 158, 11, 0.05) 8deg,
    rgba(245, 158, 11, 0.24) 22deg,
    rgba(245, 158, 11, 0.52) 29deg,
    transparent 31deg
  );
}

.stage[data-state="bug"] .scanner-edge {
  background: linear-gradient(
    to bottom,
    rgba(253, 230, 138, 0.95),
    rgba(245, 158, 11, 0.28) 55%,
    transparent
  );
  box-shadow: 0 0 10px rgba(245, 158, 11, 0.75);
}

.stage-bloom {
  position: absolute;
  left: 148px;
  top: 104px;
  width: 340px;
  height: 306px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 14;
  opacity: 0;
  will-change: transform, opacity;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(var(--bloom-rgb, 56, 189, 248), 0.55),
    rgba(var(--bloom-rgb, 56, 189, 248), 0.16) 46%,
    transparent 72%
  );
  filter: blur(16px);
}

.card-check {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 17px;
  height: 17px;
  color: #34d399;
  opacity: 0;
  transform: scale(0.7);
  will-change: transform, opacity;
}

.card-check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

/* the script owns these transforms now */
.layer-humanoid,
.layer-drone,
.arm-state {
  transition: none;
}
"""

s = s + block
open(p, 'w').write(s)
print('css appended, length', len(s))
