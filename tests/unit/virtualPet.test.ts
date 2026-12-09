import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { offering2026S } from '../../src/data/offerings/2026S';
import { freshGame, play, replayScript, snapshot, feed } from '../../src/data/parts/pet-game/model';
import { SINGLE_MAIN } from '../../src/data/parts/pet-game/catalog';

const root = path.resolve('src/data/parts/pet-game/projects');
const menu = ['6', '1', '橘子', '2', '1', '3', '4', '5', '6', '2', '团子', '7', '8', '1', '2', '0', ''].join('\n');

function runGame(dir: string): string {
  return execFileSync('python3', ['main.py'], { cwd: dir, input: menu, encoding: 'utf8' });
}

describe('virtual pet project', () => {
  it('keeps the three layouts on the same menu behavior', () => {
    const single = runGame(path.join(root, 'single/virtual_pet'));
    const modules = runGame(path.join(root, 'modules/virtual_pet'));
    const packed = runGame(path.join(root, 'package/virtual_pet'));
    expect(modules).toBe(single);
    expect(packed).toBe(single);
    expect(single).toContain('橘子吃饱了！');
    expect(single).toContain('橘子开心地追着毛线球！');
    expect(single).toContain('橘子休息了一会儿。');
    expect(single).toContain('橘子：喵喵！');
    expect(single).toContain('领养了狗狗团子。');
    expect(single).toContain('现在照顾橘子。');
    expect(single).toContain('再见。');
    expect(single).not.toContain('@classmethod');
    expect(single).not.toContain('@staticmethod');
    expect(single).not.toContain('get_count');
  });

  it('matches the class rules used by the classroom simulation', () => {
    const script = `${SINGLE_MAIN.replace(/\nif __name__ == "__main__":\n    main\(\)\s*$/, '\n')}
c = Cat("橘子")
c.play()
print("CAT", c.energy, c.mood)
d = Dog("团子")
d.play()
print("DOG", d.energy, d.mood)
print("STILL", c.energy, c.mood)
c.energy = 10
c.play()
print("LOW", c.energy, c.mood)
c.energy = 90
c.feed()
print("FED", c.energy)
print("COUNT", Pet.count)
print("NAME", valid_name("橘子"), valid_name("  "), valid_name("12345678901"))
`;
    const out = execFileSync('python3', ['-c', script], { encoding: 'utf8' });
    expect(out).toContain('橘子开心地追着毛线球！');
    expect(out).toContain('CAT 35 80');
    expect(out).toContain('团子兴奋地追着飞盘！');
    expect(out).toContain('DOG 30 85');
    expect(out).toContain('STILL 35 80');
    expect(out).toContain('能量不足，需要休息。');
    expect(out).toContain('LOW 10 80');
    expect(out).toContain('FED 100');
    expect(out).toContain('COUNT 2');
    expect(out).toContain('NAME True False False');

    const game = freshGame();
    const step = play(snapshot(game));
    expect(step.output).toBe('橘子开心地追着毛线球！');
    expect(step.afterEnergy).toBe(35);
    expect(step.afterMood).toBe(80);
    expect(game.pets[1]?.energy).toBe(50);
    const again = freshGame();
    play(again);
    const fed = feed(again);
    expect(fed.afterEnergy).toBe(55);
    const replay = replayScript(SINGLE_MAIN, [{ type: 'play' }]);
    expect(replay).not.toContain('if __name__');
    expect(replay.trim().endsWith('print(pet.name, pet.energy, pet.mood, type(pet).__name__, Pet.count)')).toBe(true);
    const replayOut = execFileSync('python3', ['-c', replay], { encoding: 'utf8' });
    expect(replayOut.trim().endsWith('橘子 35 80 Cat 2')).toBe(true);
  });

  it('does not put file lessons into this term, and does not teach class methods in lesson 9', () => {
    const refs = offering2026S.lectures.flatMap((lecture) => [
      ...(lecture.prelude ?? []),
      ...lecture.parts.map((part) => part.ref),
    ]);
    expect(refs.some((ref) => ref.startsWith('file-') || ref.startsWith('llm-'))).toBe(false);
    expect(refs).not.toContain('oop-cm');
    expect(refs).not.toContain('oop-opt-method');
  });

  it('packs each stage into its own zip', () => {
    const publicDir = path.resolve('public/lesson09/virtual-pet');
    for (const name of ['single', 'modules', 'package']) {
      const zip = path.join(publicDir, `${name}.zip`);
      expect(fs.existsSync(zip), zip).toBe(true);
      const listed = execFileSync('unzip', ['-Z1', zip], { encoding: 'utf8' });
      expect(listed).toContain('virtual_pet/main.py');
      if (name === 'package') expect(listed).toContain('virtual_pet/pets/__init__.py');
      if (name === 'modules') expect(listed).toContain('virtual_pet/pet.py');
    }
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vp-zip-'));
    execFileSync('unzip', ['-q', path.resolve('public/lesson09/virtual-pet/package.zip'), '-d', tmp]);
    const out = runGame(path.join(tmp, 'virtual_pet'));
    expect(out).toContain('再见。');
  });
});
