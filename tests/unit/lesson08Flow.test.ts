import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { offering2026S } from '../../src/data/offerings/2026S';
import { buildLesson } from '../../src/data/offerings/buildLesson';

const spec = offering2026S.lectures.find((l) => l.id === 'lesson08')!;
const lesson08 = buildLesson(spec);
const lesson09 = buildLesson(offering2026S.lectures.find((l) => l.id === 'lesson09')!);

describe('lesson08 redpacket flow', () => {
  it('assembles 11 function parts and keeps the call intro free of def and tkinter', () => {
    expect(lesson08.parts.map((p) => p.index)).toEqual([
      '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11',
    ]);
    expect(lesson08.parts.map((p) => p.title)).not.toContain('模块与自定义模块');
    expect(lesson09.parts.map((p) => p.title)).toEqual([
      '0～10分钟 · 类的定义与对象创建',
      '10～25分钟 · 方法与 self',
      '25～35分钟 · 初始化方法与实例属性',
      '35～45分钟 · 对象状态、行为与方法调用',
      '45～55分钟 · 实例属性与类属性',
      '55～65分钟 · 对象引用与容器中的对象',
      '65～80分钟 · 封装、继承、重写与多态',
      '80～90分钟 · 虚拟宠物完整项目',
      '90～100分钟 · 从单文件到模块与包',
      '补充 · 模块、包与库',
      '100～120分钟 · 全课程回顾',
      '课后 · 综合项目作业',
    ]);
    expect(offering2026S.lectures.find((l) => l.id === 'lesson10')?.title).toBe('知识脉络');
    expect(lesson09.scenes.filter((s) => s.partId).map((s) => `${s.partId} ${s.id}`)).toEqual([
      '01 pet-one', '01 pet-many', '01 pet-dict', '01 pet-grow', '01 pet-bundle', '01 pet-instance',
      '01 oop-builtin', '01 oop-define', '01 oop-ex1',
      '02 sb-conflict', '02 sb-add', '02 sb-call', '02 sb-why', '02 sb-unify', '02 sb-name',
      '03 oop-attr', '03 oop-init', '03 oop-ex2', '03 oop-ex4',
      '04 oop-method', '04 pet-live', '04 oop-ex3',
      '05 nx-shared', '05 nx-classattr', '05 nx-count', '05 nx-shadow',
      '06 nx-two', '06 nx-alias', '06 nx-arg', '06 nx-box', '06 nx-rebind', '06 nx-is',
      '07 nx-badstate', '07 nx-eatmethod', '07 nx-encap',
      '07 nx-dup', '07 nx-inherit', '07 nx-override', '07 nx-super',
      '07 nx-iftype', '07 nx-onecall', '07 nx-duck', '07 nx-oopsum',
      '08 vp-refactor', '08 vp-loop', '08 vp-manage', '08 vp-play',
      '09 mod-scale', '09 mod-package', '09 mod-import-ways', '09 mod-own', '09 mod-main',
      '10 lib-three', '10 lib-import', '10 lib-ready', '10 lib-math', '10 lib-daily', '10 lib-stdlib', '10 lib-third', '10 lib-pip', '10 lib-place',
      '11 review-panorama', '11 review-types', '11 review-control', '11 review-objects', '11 review-organize', '11 review-solve', '11 review-close',
      '12 oop-project',
    ]);
    expect(lesson09.scenes.some((scene) => scene.id === 'nx-choose' || scene.id === 'nx-classmethod' || scene.id === 'nx-static')).toBe(false);
    const firstCall = lesson08.scenes.find((s) => s.id === 'fn-why-name')!;
    expect(firstCall.code?.initial).not.toContain('def');

    for (const scene of lesson08.scenes) {
      expect(scene.content.playlistFormApp).toBeUndefined();
      if (scene.code) {
        expect(scene.code.editable, scene.id).toBe(true);
        expect(scene.code.initial, scene.id).not.toContain('tkinter');
      }
    }
  });

  it('executes every non-interactive run scene and level-3 solution cleanly in Python 3', () => {
    for (const s of lesson08.scenes) {
      if (s.type === 'run' && s.code && !s.pairedCode && !s.code.initial.includes('input(')) {
        if (!s.expectedOutput) continue;
        const out = execFileSync('python3', ['-c', s.code.initial], { encoding: 'utf8' }).trim();
        expect(out, s.id).toBe(s.expectedOutput.trim());
      }
      if ((s.type === 'debug' || s.type === 'challenge') && s.hints?.length === 3 && s.expectedOutput) {
        const h3 = s.hints[2]!.text;
        const fullCode = s.id === 'fn-close-challenge'
          ? s.code!.initial.replace(/def send_and_grab[\s\S]*?pass/, h3)
          : h3;
        const out = execFileSync('python3', ['-c', fullCode], { encoding: 'utf8' }).trim();
        expect(out, `${s.id} hint 3`).toBe(s.expectedOutput.trim());
      }
    }
  });

  it('runs paired custom module pet.py + main.py together', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lesson09-mod-'));
    try {
      for (const id of ['mod-own', 'mod-main']) {
        const scene = lesson09.scenes.find((s) => s.id === id)!;
        expect(scene.pairedCode).toBeDefined();
        fs.writeFileSync(path.join(tmpDir, 'pet.py'), scene.code!.initial, 'utf8');
        fs.writeFileSync(path.join(tmpDir, 'main.py'), scene.pairedCode!.initial, 'utf8');
        const modOut = execFileSync('python3', ['pet.py'], { cwd: tmpDir, encoding: 'utf8' });
        const mainOut = execFileSync('python3', ['main.py'], { cwd: tmpDir, encoding: 'utf8' });
        if (id === 'mod-own') {
          expect(modOut).toContain('正在单独运行 pet.py');
          expect(modOut).toContain('橘子：喵喵！');
          expect(mainOut.trim()).toBe('团子：喵喵！');
        } else {
          expect(modOut).toContain('__main__');
          expect(modOut).toContain('正在单独运行');
          expect(modOut).toContain('橘子：喵喵！');
          expect(mainOut).toContain('pet 模块里的 __name__ 是: pet');
          expect(mainOut).toContain('main.py 里的 __name__ 是: __main__');
          expect(mainOut).not.toContain('正在单独运行');
          expect(mainOut).toContain('团子：喵喵！');
        }
      }
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
