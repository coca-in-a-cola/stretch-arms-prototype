import * as THREE from 'three';
import { LEVELS } from './layout';

const ink = '#191c27', lights = ['#ff474a', '#ffce47', '#5be3cf', '#ffeb89'];
type Brush = CanvasRenderingContext2D;

// Paint once, then reuse the same cutouts at different depths in the set.
function paint(width: number, height: number, draw: (g: Brush) => void) {
  const c = document.createElement('canvas');
  c.width = width; c.height = height;
  const g = c.getContext('2d')!;
  g.lineJoin = g.lineCap = 'round';
  g.strokeStyle = ink;
  draw(g);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false });
}

function disc(g: Brush, x: number, y: number, r: number, color: string) {
  g.fillStyle = color;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}

function ornament(g: Brush, x: number, y: number, r: number, color: string) {
  disc(g, x, y, r + 2, ink);
  disc(g, x, y, r, color);
  disc(g, x - r * .34, y - r * .34, r * .27, '#fffce5');
}

function fir(g: Brush) {
  g.lineWidth = 7;
  g.fillStyle = '#784634'; g.fillRect(174, 560, 52, 126); g.strokeRect(174, 560, 52, 126);
  for (let i = 0; i < 4; i++) {
    g.save(); g.translate(200, 604 - 109 * i); g.scale(1 - i * .17, 1 - i * .09);
    g.beginPath(); g.moveTo(0, -256);
    g.quadraticCurveTo(85,-90,188,-15);
    g.quadraticCurveTo(170,10,112,4); g.lineTo(129,25);
    g.quadraticCurveTo(68,31,34,11); g.lineTo(36,33);
    g.quadraticCurveTo(-40,33,-75,8); g.lineTo(-71,28);
    g.quadraticCurveTo(-150,23,-189,-9); g.quadraticCurveTo(-78,-96,0,-256);
    g.fillStyle = ['#18534a','#1d6e54','#21815f','#31946b'][i]; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-145,-45); g.quadraticCurveTo(-18,10,129,-65);
    g.lineWidth = 6; g.strokeStyle = '#ffd869'; g.stroke();
    for (let j = -2; j <= 2; j++) ornament(g, j * 54, -13 - j*j*7 - j*4, 14, lights[(j+2+i)%4]);
    g.restore();
  }
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, r = i % 2 ? 26 : 57;
    g.lineTo(200 + Math.sin(a)*r, 66 - Math.cos(a)*r);
  }
  g.closePath(); g.fillStyle = '#ffcb36'; g.fill(); g.stroke();
  for (const [x,y,w,color] of [[48,611,103,'#db3d3d'],[238,627,119,'#ecad3e'],[119,653,89,'#d72f40']] as const) {
    g.fillStyle = color; g.fillRect(x,y,w,710-y); g.strokeRect(x,y,w,710-y);
    g.fillStyle = '#fff1aa'; g.fillRect(x+w*.4,y,w*.2,710-y); g.fillRect(x,y+14,w,9);
  }
}

function garland(g: Brush) {
  const y = (x: number) => 25 + 109 * Math.sin(Math.PI * x / 1024);
  g.lineWidth = 7; g.beginPath();
  for (let x = 0; x <= 1024; x += 4) g.lineTo(x, y(x));
  g.stroke();
  for (let i = 0; i < 16; i++) {
    const x = 32 + i*64, h = y(x), color = lights[i%4];
    g.fillStyle = ink; g.fillRect(x-7,h-3,14,21);
    g.shadowColor = color; g.shadowBlur = 20;
    ornament(g,x,h+26,13,color); g.shadowBlur = 0;
  }
}

function wreath(g: Brush) {
  for (let i = 0; i < 36; i++) {
    const a = i * Math.PI / 18;
    disc(g,128+Math.cos(a)*89,128+Math.sin(a)*89,32,i%2 ? '#237558' : '#11453b');
  }
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ornament(g,128+Math.cos(a)*89,128+Math.sin(a)*89,12,lights[i%2]);
  }
  g.fillStyle = '#ed3945'; g.lineWidth = 5;
  for (const sign of [-1,1]) {
    g.beginPath(); g.moveTo(128,40);
    g.quadraticCurveTo(128+sign*84,-32,128+sign*57,71);
    g.closePath(); g.fill(); g.stroke();
  }
  ornament(g,128,40,18,'#ffb636');
}

function snowfall() {
  const count = 620;
  const positions = new THREE.BufferAttribute(new Float32Array(count*3),3);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', positions);
  const flake = paint(32,32,g => disc(g,16,16,15,'#ffffff'));
  const snow = new THREE.Points(geometry, new THREE.PointsMaterial({
    size: .077, map: flake.map, transparent: true, opacity: .8, depthWrite: false,
  }));
  snow.frustumCulled = false;
  function update(time: number) {
    for (let i = 0; i < count; i++) {
      const x = (i*13.127 % 44) - 22 + .45*Math.sin(time+i);
      const y = 10 - (i*7.63 + time*(.56 + i%5*.11)) % 10;
      positions.setXYZ(i, x, y, (i*4.697 % 14)-9);
    }
    positions.needsUpdate = true;
  }
  return { snow, update };
}

/** Kept outside the interactive scenery scan and the monochrome pass. */
export function decorate(levels: Record<number, THREE.Group>) {
  const bar = new THREE.Group(), street = new THREE.Group();
  levels[1].add(bar); levels[2].add(street);
  const tree = paint(400,720,fir), strand = paint(1024,200,garland), ring = paint(256,256,wreath);
  const plane = new THREE.PlaneGeometry();
  function place(group: THREE.Group, mat: THREE.Material, x: number, y: number, z: number, w: number, h: number) {
    const decoration = new THREE.Mesh(plane, mat);
    decoration.position.set(x,y,z); decoration.scale.set(w,h,1);
    group.add(decoration);
  }
  for (const x of [-6.6,6.6]) place(bar,tree,x,2.38,-4.7,2.65,4.76);
  for (const x of [-6,6]) place(bar,strand,x,5.75,-3.9,12,2.34);
  place(bar,ring,0,4.33,-6,1.98,1.98);
  place(bar,strand,.3,.76,-1.8,6.4,.74);
  for (const x of [-13.6,-2.25,3.8,12]) place(street,tree,x,2.26,-5.7,2.5,4.52);
  for (const x of [-14,0,14]) place(street,strand,x,5.87,-3.6,14,2.4);
  place(street,ring,5.52,1.3,-1.66,1.17,1.17);
  place(street,strand,-8,.89,-1.5,9.2,1.04);
  const snowcap = paint(512,64,g => {
    g.fillStyle = '#f3fcff'; g.beginPath(); g.moveTo(0,0); g.lineTo(512,0);
    for (let x = 512; x >= 0; x -= 8) g.lineTo(x,31 + 9*Math.sin(x*.06) + 10*Math.cos(x*.15));
    g.fill();
  });
  for (const c of LEVELS[2].covers) {
    if (!['van','crate','dumpster','pallet','barrier','rail'].includes(c.look)) continue;
    const {min,max} = c;
    place(street,snowcap,(min.x+max.x)/2,max.y-.05,max.z+.065,max.x-min.x,.21);
  }
  const flakes = snowfall();
  street.add(flakes.snow);
  return {
    show(enabled: boolean) { bar.visible = street.visible = enabled; },
    tick(time: number, motion: boolean) {
      flakes.snow.visible = motion;
      if (motion && levels[2].visible) flakes.update(time);
      strand.opacity = motion ? .94 + .06*Math.sin(time*3) : 1;
    },
  };
}
