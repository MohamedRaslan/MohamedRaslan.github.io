import { animate } from 'motion';

export type HumanoidMood = 'happy' | 'scan' | 'alert' | 'pass';
export type HumanoidPose =
  | 'idle'
  | 'wave'
  | 'scan'
  | 'point-left'
  | 'point-right'
  | 'point-up'
  | 'alert'
  | 'celebrate'
  | 'think';

type JointName =
  | 'root'
  | 'shadow'
  | 'torso'
  | 'head'
  | 'antenna'
  | 'eyes'
  | 'eye-l'
  | 'eye-r'
  | 'arm-l'
  | 'forearm-l'
  | 'hand-l'
  | 'arm-r'
  | 'forearm-r'
  | 'hand-r'
  | 'leg-l'
  | 'shin-l'
  | 'leg-r'
  | 'shin-r';

interface JointTransform {
  x?: number;
  y?: number;
  rotate?: number;
  scale?: number;
  scaleX?: number;
  scaleY?: number;
}

type PoseSpec = Partial<Record<JointName, JointTransform>>;

const EASE = [0.22, 1, 0.36, 1] as const;

const POSES: Record<HumanoidPose, PoseSpec> = {
  idle: {
    root: { x: 0, y: 0, rotate: 0 },
    shadow: { scaleX: 1 },
    torso: { rotate: 0, y: 0 },
    head: { rotate: -2, y: 0 },
    antenna: { rotate: -8 },
    'arm-l': { rotate: 6 },
    'forearm-l': { rotate: -8 },
    'hand-l': { rotate: 0 },
    'arm-r': { rotate: -8 },
    'forearm-r': { rotate: 10 },
    'hand-r': { rotate: 0 },
    'leg-l': { rotate: 3 },
    'shin-l': { rotate: -3 },
    'leg-r': { rotate: -3 },
    'shin-r': { rotate: 3 },
  },
  wave: {
    root: { x: 0, y: 0, rotate: 0 },
    shadow: { scaleX: 1 },
    torso: { rotate: -3, y: 0 },
    head: { rotate: -7, y: 0 },
    antenna: { rotate: 8 },
    'arm-l': { rotate: 10 },
    'forearm-l': { rotate: -14 },
    'hand-l': { rotate: 0 },
    'arm-r': { rotate: -124 },
    'forearm-r': { rotate: -18 },
    'hand-r': { rotate: 8 },
    'leg-l': { rotate: 4 },
    'shin-l': { rotate: -4 },
    'leg-r': { rotate: -4 },
    'shin-r': { rotate: 4 },
  },
  scan: {
    root: { x: 3, y: 0, rotate: 0 },
    shadow: { scaleX: 1.02 },
    torso: { rotate: 6, y: 2 },
    head: { rotate: 7, y: 1 },
    antenna: { rotate: 16 },
    'arm-l': { rotate: 20 },
    'forearm-l': { rotate: -28 },
    'hand-l': { rotate: 0 },
    'arm-r': { rotate: -86 },
    'forearm-r': { rotate: -14 },
    'hand-r': { rotate: 6 },
    'leg-l': { rotate: 6 },
    'shin-l': { rotate: -5 },
    'leg-r': { rotate: -5 },
    'shin-r': { rotate: 6 },
  },
  'point-left': {
    root: { x: -4, y: 0, rotate: 0 },
    shadow: { scaleX: 1.04 },
    torso: { rotate: -7, y: 1 },
    head: { rotate: -10, y: 0 },
    antenna: { rotate: 12 },
    'arm-l': { rotate: 96 },
    'forearm-l': { rotate: 12 },
    'hand-l': { rotate: -8 },
    'arm-r': { rotate: -18 },
    'forearm-r': { rotate: 24 },
    'hand-r': { rotate: 0 },
    'leg-l': { rotate: 8 },
    'shin-l': { rotate: -6 },
    'leg-r': { rotate: -5 },
    'shin-r': { rotate: 4 },
  },
  'point-right': {
    root: { x: 4, y: 0, rotate: 0 },
    shadow: { scaleX: 1.04 },
    torso: { rotate: 7, y: 1 },
    head: { rotate: 10, y: 0 },
    antenna: { rotate: 14 },
    'arm-l': { rotate: 18 },
    'forearm-l': { rotate: -24 },
    'hand-l': { rotate: 0 },
    'arm-r': { rotate: -96 },
    'forearm-r': { rotate: -12 },
    'hand-r': { rotate: 8 },
    'leg-l': { rotate: 5 },
    'shin-l': { rotate: -4 },
    'leg-r': { rotate: -8 },
    'shin-r': { rotate: 6 },
  },
  'point-up': {
    root: { x: 0, y: -3, rotate: 0 },
    shadow: { scaleX: 0.94 },
    torso: { rotate: -4, y: -1 },
    head: { rotate: -8, y: -2 },
    antenna: { rotate: 18 },
    'arm-l': { rotate: 146 },
    'forearm-l': { rotate: 10 },
    'hand-l': { rotate: 0 },
    'arm-r': { rotate: -16 },
    'forearm-r': { rotate: 22 },
    'hand-r': { rotate: 0 },
    'leg-l': { rotate: 4 },
    'shin-l': { rotate: -4 },
    'leg-r': { rotate: -4 },
    'shin-r': { rotate: 4 },
  },
  alert: {
    root: { x: 0, y: -4, rotate: 0 },
    shadow: { scaleX: 0.92 },
    torso: { rotate: -2, y: 2 },
    head: { rotate: 6, y: -2 },
    antenna: { rotate: 22 },
    'arm-l': { rotate: 122 },
    'forearm-l': { rotate: -22 },
    'hand-l': { rotate: -12 },
    'arm-r': { rotate: -122 },
    'forearm-r': { rotate: 22 },
    'hand-r': { rotate: 12 },
    'leg-l': { rotate: 14 },
    'shin-l': { rotate: -14 },
    'leg-r': { rotate: -14 },
    'shin-r': { rotate: 14 },
  },
  celebrate: {
    root: { x: 0, y: -6, rotate: 0 },
    shadow: { scaleX: 0.86 },
    torso: { rotate: 3, y: -2 },
    head: { rotate: -6, y: -2 },
    antenna: { rotate: 14 },
    'arm-l': { rotate: 136 },
    'forearm-l': { rotate: -16 },
    'hand-l': { rotate: 0 },
    'arm-r': { rotate: -144 },
    'forearm-r': { rotate: 14 },
    'hand-r': { rotate: 0 },
    'leg-l': { rotate: 9 },
    'shin-l': { rotate: -16 },
    'leg-r': { rotate: -9 },
    'shin-r': { rotate: 16 },
  },
  think: {
    root: { x: 0, y: 0, rotate: 0 },
    shadow: { scaleX: 1 },
    torso: { rotate: -4, y: 1 },
    head: { rotate: 10, y: 1 },
    antenna: { rotate: 6 },
    'arm-l': { rotate: 22 },
    'forearm-l': { rotate: -54 },
    'hand-l': { rotate: 10 },
    'arm-r': { rotate: -42 },
    'forearm-r': { rotate: -102 },
    'hand-r': { rotate: -14 },
    'leg-l': { rotate: 4 },
    'shin-l': { rotate: -4 },
    'leg-r': { rotate: -6 },
    'shin-r': { rotate: 6 },
  },
};

const isReducedMotion = () =>
  document.documentElement.getAttribute('data-reduced') === 'true' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export interface HumanoidController {
  setMood: (mood: HumanoidMood) => void;
  setPose: (pose: HumanoidPose, duration?: number) => void;
  pointToward: (clientX: number, clientY: number) => void;
  lookAt: (nx: number, ny: number) => void;
  blink: () => void;
  destroy: () => void;
}

export function createHumanoidController(svg: SVGSVGElement): HumanoidController {
  const joints = new Map<JointName, SVGElement>();
  svg.querySelectorAll<SVGElement>('[data-joint]').forEach((el) => {
    const name = el.dataset.joint as JointName | undefined;
    if (name) joints.set(name, el);
  });

  const activeLoops: { stop: () => void }[] = [];
  const activeTransitions = new Map<JointName, { stop: () => void }>();

  let currentPose: HumanoidPose = 'idle';
  let blinkTimer = 0;
  let gazeX = 0;
  let gazeY = 0;

  const stopLoops = () => {
    while (activeLoops.length) {
      activeLoops.pop()?.stop();
    }
  };

  const applyJoint = (name: JointName, target: JointTransform, duration: number) => {
    const el = joints.get(name);
    if (!el) return;
    activeTransitions.get(name)?.stop();
    activeTransitions.delete(name);

    const props: Record<string, number> = {};
    if (target.x !== undefined) props.x = target.x;
    if (target.y !== undefined) props.y = target.y;
    if (target.rotate !== undefined) props.rotate = target.rotate;
    if (target.scale !== undefined) props.scale = target.scale;
    if (target.scaleX !== undefined) props.scaleX = target.scaleX;
    if (target.scaleY !== undefined) props.scaleY = target.scaleY;

    if (duration <= 0 || isReducedMotion()) {
      const tx = target.x ?? 0;
      const ty = target.y ?? 0;
      const rot = target.rotate ?? 0;
      const sx = target.scaleX ?? target.scale ?? 1;
      const sy = target.scaleY ?? target.scale ?? 1;
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sx}, ${sy})`;
      return;
    }

    const anim = animate(el, props, { duration, ease: EASE });
    activeTransitions.set(name, anim);
  };

  const startPoseLoop = (pose: HumanoidPose) => {
    stopLoops();
    if (isReducedMotion()) return;

    const torso = joints.get('torso');
    const head = joints.get('head');
    const root = joints.get('root');
    const shadow = joints.get('shadow');
    const forearmR = joints.get('forearm-r');
    const armL = joints.get('arm-l');
    const armR = joints.get('arm-r');
    const antenna = joints.get('antenna');

    if (pose === 'idle') {
      if (torso) {
        activeLoops.push(
          animate(torso, { y: [0, -2.5, 0] }, { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
      if (antenna) {
        activeLoops.push(
          animate(antenna, { rotate: [-10, 4, -10] }, { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
    } else if (pose === 'wave') {
      if (forearmR) {
        activeLoops.push(
          animate(
            forearmR,
            { rotate: [-28, 18, -28] },
            { duration: 0.68, repeat: Infinity, ease: 'easeInOut' },
          ),
        );
      }
      if (torso) {
        activeLoops.push(
          animate(torso, { rotate: [-4, -1, -4] }, { duration: 1.36, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
    } else if (pose === 'scan') {
      if (antenna) {
        activeLoops.push(
          animate(antenna, { rotate: [10, 24, 10] }, { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
      if (head) {
        activeLoops.push(
          animate(head, { rotate: [4, 11, 4] }, { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
    } else if (pose === 'alert') {
      if (root) {
        activeLoops.push(
          animate(root, { y: [0, -14, -2, -8, -4] }, { duration: 0.72, ease: EASE }),
        );
      }
      if (shadow) {
        activeLoops.push(
          animate(shadow, { scaleX: [1, 0.76, 0.96, 0.86, 0.92] }, { duration: 0.72, ease: EASE }),
        );
      }
      if (armL && armR) {
        activeLoops.push(
          animate(armL, { rotate: [116, 130, 116] }, { duration: 0.55, repeat: Infinity, ease: 'easeInOut' }),
          animate(armR, { rotate: [-116, -130, -116] }, { duration: 0.55, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
      if (antenna) {
        activeLoops.push(
          animate(antenna, { rotate: [16, 28, 16] }, { duration: 0.35, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
    } else if (pose === 'celebrate') {
      if (root) {
        activeLoops.push(
          animate(root, { y: [0, -16, 0, -10, 0] }, { duration: 1.15, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
      if (shadow) {
        activeLoops.push(
          animate(shadow, { scaleX: [1, 0.74, 1, 0.84, 1] }, { duration: 1.15, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
      if (armR && armL) {
        activeLoops.push(
          animate(armR, { rotate: [-136, -156, -136] }, { duration: 0.58, repeat: Infinity, ease: 'easeInOut' }),
          animate(armL, { rotate: [128, 146, 128] }, { duration: 0.58, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
    } else if (pose === 'think') {
      if (head) {
        activeLoops.push(
          animate(head, { rotate: [8, 13, 8] }, { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
      if (antenna) {
        activeLoops.push(
          animate(antenna, { rotate: [2, 12, 2] }, { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
    } else if (pose === 'point-left' || pose === 'point-right' || pose === 'point-up') {
      if (torso) {
        activeLoops.push(
          animate(torso, { y: [1, -1.5, 1] }, { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }),
        );
      }
    }
  };

  const setMood = (mood: HumanoidMood) => {
    svg.dataset.mood = mood;
  };

  const setPose = (pose: HumanoidPose, duration = 0.48) => {
    currentPose = pose;
    svg.dataset.pose = pose;
    stopLoops();
    const spec = POSES[pose];
    (Object.keys(spec) as JointName[]).forEach((joint) => {
      const target = spec[joint];
      if (target) applyJoint(joint, target, duration);
    });
    window.setTimeout(() => {
      if (currentPose === pose) startPoseLoop(pose);
    }, Math.max(0, duration * 750));
  };

  /** Aim head, eyes, and closest arm dynamically toward a screen coordinate. */
  const pointToward = (clientX: number, clientY: number) => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.45;
    const dx = clientX - cx;
    const dy = clientY - cy;

    const nx = Math.max(-1, Math.min(1, dx / 360));
    const ny = Math.max(-1, Math.min(1, dy / 280));
    lookAt(nx, ny);

    // Choose whether to point up, left, or right with natural shoulder angles
    if (dy < -160 && Math.abs(dx) < 160) {
      setPose('point-up', 0.42);
      return;
    }

    const pointingLeft = dx < 0;
    const basePose: HumanoidPose = pointingLeft ? 'point-left' : 'point-right';
    setPose(basePose, 0.42);

    // Fine-tune shoulder elevation to aim directly at the target element
    const angleDeg = (Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI; // -90 (up) to +90 (down)
    const clamped = Math.max(-65, Math.min(35, angleDeg));
    if (pointingLeft) {
      applyJoint('arm-l', { rotate: 90 - clamped }, 0.45);
      applyJoint('forearm-l', { rotate: 8 }, 0.45);
    } else {
      applyJoint('arm-r', { rotate: -(90 - clamped) }, 0.45);
      applyJoint('forearm-r', { rotate: -8 }, 0.45);
    }
  };

  const lookAt = (nx: number, ny: number) => {
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    if (Math.abs(clampedX - gazeX) < 0.01 && Math.abs(clampedY - gazeY) < 0.01) return;
    gazeX = clampedX;
    gazeY = clampedY;

    const eyes = joints.get('eyes');
    if (eyes) {
      eyes.style.transform = `translate3d(${(gazeX * 7).toFixed(2)}px, ${(gazeY * 4.5).toFixed(2)}px, 0)`;
    }
  };

  const blink = () => {
    if (isReducedMotion()) return;
    const eyeL = joints.get('eye-l');
    const eyeR = joints.get('eye-r');
    if (eyeL) animate(eyeL, { scaleY: [1, 0.08, 1] }, { duration: 0.22, ease: 'easeInOut' });
    if (eyeR) animate(eyeR, { scaleY: [1, 0.08, 1] }, { duration: 0.22, ease: 'easeInOut' });
  };

  const scheduleBlink = () => {
    window.clearTimeout(blinkTimer);
    blinkTimer = window.setTimeout(() => {
      blink();
      scheduleBlink();
    }, 2800 + Math.random() * 3400);
  };

  setPose('idle', 0);
  scheduleBlink();

  return {
    setMood,
    setPose,
    pointToward,
    lookAt,
    blink,
    destroy: () => {
      stopLoops();
      activeTransitions.forEach((a) => a.stop());
      activeTransitions.clear();
      window.clearTimeout(blinkTimer);
    },
  };
}
