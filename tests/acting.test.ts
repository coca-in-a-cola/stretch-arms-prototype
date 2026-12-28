import { expect, test } from 'bun:test';
import { PlaneGeometry } from 'three';
import { Game } from '../src/game';
import { bend, reaction } from '../src/acting';

test('a punch interrupts the wind-up and settles back to the idle pose', () => {
  for (const skin of ['cat', 'walrus', 'bulldog'] as const) {
    const act = (since: number, wind = 0) => reaction(skin, 3, 5, wind, since, true);
    expect(act(0).hurt).toBe(true);
    expect(act(0).stretch).toBeLessThan(-.1);
    expect(act(.5)).toEqual(act(Infinity));
    expect(act(Infinity, .7).lean).toBeGreaterThan(act(Infinity, 1).lean);
    expect(reaction(skin, 3, 5, .8, .03, false)).toEqual({ stretch: 0, lean: 0, reach: 0, hurt: false });
  }
});

test('gesture moves the upper body while the feet stay planted, with no accumulated drift', () => {
  const mesh = new PlaneGeometry(1.52, 1.9, 10, 14);
  const pos = mesh.attributes.position;
  bend(mesh, 'walrus', 0, 0);
  const rest = pos.array.slice();
  bend(mesh, 'walrus', .08, .1);
  expect(pos.getY(10)).toBeGreaterThan(pos.getY(0));
  expect(pos.getY(pos.count - 1)).toBe(0);
  expect(pos.getX(pos.count - 1)).toBe(rest[rest.length - 3]);
  bend(mesh, 'walrus', 0, 0);
  expect(pos.array).toEqual(rest);
});

test('a bar patron stays the same character after changing cover', () => {
  const game = new Game();
  game.start(1);
  game.spawn();
  const patron = game.actors.find(a => a.skin === 'bulldog')!;
  expect(patron.layer).toBe('midground');
  game.tick(2.3);
  expect(patron.layer).toBe('foreground');
  expect(patron.skin).toBe('bulldog');
});
