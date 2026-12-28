import type { PlaneGeometry } from 'three';
import { RISE_TIME, type Skin } from './layout';

const unit = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => unit(x) ** 2 * (3 - 2 * unit(x));

/** Seconds since contact, not render frames. The first beat holds through hit-stop. */
export function reaction(skin: Skin = 'cat', age: number, phase: number, wind: number, sinceHit: number, moving: boolean) {
  if (!moving) return { stretch: 0, lean: 0, reach: 0, hurt: false };
  const heavy = skin === 'bulldog', loose = skin === 'walrus';
  const rhythm = phase * (loose ? 3.8 : heavy ? 5 : 6.4);
  const breath = Math.sin(rhythm);
  // Extend on the way up, compress against the stop, then settle.
  const entrance = unit(age / (RISE_TIME + .18));
  const spring = Math.sin(entrance * Math.PI * 2) * (1 - entrance);
  const load = smooth(wind / .65);
  const snap = smooth((wind - .84) / .16);
  const stagger = unit(sinceHit / (heavy ? .43 : .34));
  const recoil = Math.cos(2.6 * Math.PI * stagger) * (1 - stagger) ** 2;
  const idle = (1 - load) * (1 - Math.abs(recoil));
  return {
    stretch: .024 * breath * idle + .13 * spring - .064 * load + .10 * snap - .15 * recoil,
    lean: .036 * Math.sin(rhythm * .5) * idle + .08 * load - .14 * snap + .125 * recoil,
    reach: (.034 * Math.cos(rhythm + .6) + .048 * breath) * idle + .09 * load - .18 * snap - .15 * recoil,
    hurt: sinceHit < .22,
  };
}

/** Bend at the waist, then move the glove or mug independently. Rebuild from
 * the original UVs each frame so repeated reactions never drift off the feet. */
export function bend(geometry: PlaneGeometry, skin: Skin = 'cat', lean: number, reach: number) {
  const { position, uv } = geometry.attributes;
  const { width, height } = geometry.parameters;
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i), v = uv.getY(i);
    const arm = skin === 'walrus' ? smooth((u - .5) * 3) : smooth((.5 - u) * 3);
    const hand = arm * smooth((v - .32) * 4);
    const torso = smooth((v - .12) / .8);
    position.setXY(i, (u - .5) * width + lean * torso + hand * reach * .35, v * height + hand * reach);
  }
  position.needsUpdate = true;
}
