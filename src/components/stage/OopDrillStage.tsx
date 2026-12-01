import { useEffect, useState } from 'react';
import { useSceneEngine } from '../../engine/SceneEngine';
import { useStageAdvance } from '../../hooks/useStageAdvance';
import {
  DRILL_KIND,
  HEAL_ROWS,
  LIGHT_FIX,
  READ_STEPS,
  VIDEO_FIX,
  fixLooksSolved,
  readQuestions,
  readView,
  setOopDrillOn,
  type OopDrillId,
} from '../../data/parts/shop-class/oopDrill';
import { box, edge, line, type OopView } from '../../data/parts/shop-class/oopFlow';
import { OopGraph } from './OopStage';

export function OopDrillStage({ id, sceneId }: { id: OopDrillId; sceneId: string }) {
  const kind = DRILL_KIND[id];
  if (kind === 'read' && (id === 'ex1' || id === 'ex2' || id === 'ex3')) {
    return <ReadDrill id={id} sceneId={sceneId} />;
  }
  if (id === 'ex4' || id === 'ex5') return <FixDrill id={id} />;
  return null;
}

function ReadDrill({ id, sceneId }: { id: 'ex1' | 'ex2' | 'ex3'; sceneId: string }) {
  const steps = READ_STEPS[id];
  const [started, setStarted] = useState(false);
  const { phase, advance, retreat, reset, done } = useStageAdvance(sceneId, steps.length - 1, started);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setStarted(false);
    setPlaying(false);
    setOopDrillOn(false);
    return () => setOopDrillOn(false);
  }, [sceneId]);

  useEffect(() => {
    setOopDrillOn(started);
  }, [started]);

  useEffect(() => {
    if (!playing || !started || done) return;
    const timer = window.setInterval(() => {
      if (!advance()) setPlaying(false);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [playing, started, done, advance]);

  const step = steps[Math.min(phase, steps.length - 1)];

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-white px-3 py-2">
      <ul className="mb-2 list-disc pl-5 text-lg text-text-primary">
        {readQuestions(id).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {!started ? (
        <button
          type="button"
          className="w-fit rounded-full border border-border-light px-4 py-1 text-base text-text-primary"
          onClick={() => {
            reset();
            setStarted(true);
          }}
        >
          查看执行过程
        </button>
      ) : (
        <>
          <OopGraph view={readView(id, phase)} />
          {id === 'ex3' && (
            <table className="mb-2 w-full text-left text-base text-text-primary">
              <thead>
                <tr className="border-b border-border-light">
                  <th className="py-1 pr-2 font-semibold">执行语句</th>
                  <th className="py-1 pr-2 font-semibold">self 引用</th>
                  <th className="py-1 pr-2 font-semibold">p1.hp</th>
                  <th className="py-1 font-semibold">p2.hp</th>
                </tr>
              </thead>
              <tbody>
                {HEAL_ROWS.filter((row) => phase >= row.from).map((row) => (
                  <tr key={row.stmt} className={phase === row.from ? 'font-semibold text-[#9A3412]' : ''}>
                    <td className="py-1 pr-2 font-mono">{row.stmt}</td>
                    <td className="py-1 pr-2">{row.self}</td>
                    <td className="py-1 pr-2 font-mono">{row.p1}</td>
                    <td className="py-1 font-mono">{row.p2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="text-xl font-semibold leading-snug text-text-primary">{step.caption}</p>
          {step.output && phase === steps.length - 1 && (
            <pre className="mt-1 font-mono text-lg text-text-primary">{step.output}</pre>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Ctrl
              onClick={() => {
                setPlaying(false);
                retreat();
              }}
            >
              上一步
            </Ctrl>
            <Ctrl
              onClick={() => {
                setPlaying(false);
                advance();
              }}
            >
              下一步
            </Ctrl>
            <Ctrl onClick={() => setPlaying((value) => !value)}>{playing && !done ? '暂停' : '自动播放'}</Ctrl>
            <Ctrl
              onClick={() => {
                setPlaying(false);
                reset();
              }}
            >
              重置
            </Ctrl>
            <span className="font-mono text-base text-text-secondary">
              {phase + 1} / {steps.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

function FixDrill({ id }: { id: 'ex4' | 'ex5' }) {
  const { state } = useSceneEngine();
  const code = state.sceneLocal.code;
  const solved = fixLooksSolved(id, code);
  const result = state.sceneLocal.lastOutput;
  const [trace, setTrace] = useState<'bug' | 'fix'>('bug');
  const [phase, setPhase] = useState(0);
  const max = 3;

  useEffect(() => {
    setTrace('bug');
    setPhase(0);
  }, [id]);

  const asked =
    id === 'ex5' ? '调用 turn_on() 时明明没有显式传递参数，为什么会产生 TypeError？' : '程序能否正常运行？错在哪里？';

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-white px-3 py-2">
      <p className="text-lg text-text-primary">{asked}</p>
      <p className="mt-1 text-base text-text-secondary">左侧改代码后点运行。下面的过程用来对照，不会改你的代码。</p>
      {result && (
        <p className="mt-2 text-lg font-semibold text-text-primary">
          {result.error
            ? `这次运行：${result.error.type}`
            : `这次运行输出：${result.stdout.trim() || '（无输出）'}`}
        </p>
      )}
      <OopGraph view={id === 'ex4' ? videoView(trace, phase, solved && !result?.error) : lightView(trace, phase)} />
      <p className="text-xl font-semibold text-text-primary">{id === 'ex4' ? videoCaption(trace, phase) : lightCaption(trace, phase)}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Ctrl onClick={() => setPhase((value) => Math.max(0, value - 1))}>上一步</Ctrl>
        <Ctrl onClick={() => setPhase((value) => Math.min(max, value + 1))}>下一步</Ctrl>
        <Ctrl
          onClick={() => {
            setTrace('bug');
            setPhase(0);
          }}
        >
          错误过程
        </Ctrl>
        <Ctrl
          onClick={() => {
            setTrace('fix');
            setPhase(0);
          }}
        >
          修正过程
        </Ctrl>
        <span className="font-mono text-base text-text-secondary">
          {phase + 1} / {max + 1}
        </span>
      </div>
      <details className="mt-2 text-base text-text-secondary">
        <summary>参考答案</summary>
        {id === 'ex4' ? (
          <div className="mt-1 space-y-2 text-text-primary">
            <p>访问 v.title 时产生 AttributeError。初始化方法只给局部变量 title 重新赋值，没有创建实例属性。</p>
            <pre className="whitespace-pre-wrap font-mono text-base">{VIDEO_FIX}</pre>
            <p>输出：Python入门</p>
          </div>
        ) : (
          <div className="mt-1 space-y-2 text-text-primary">
            <p>lamp.turn_on() 等价于 Light.turn_on(lamp)。实例会被自动传进去，但 turn_on 没有形参接收它，所以在绑定参数时就 TypeError，方法体还没执行。</p>
            <pre className="whitespace-pre-wrap font-mono text-base">{LIGHT_FIX}</pre>
            <p>输出：True</p>
          </div>
        )}
      </details>
    </div>
  );
}

function videoCaption(trace: 'bug' | 'fix', phase: number) {
  if (trace === 'bug') {
    return [
      '调用 Video("Python入门")，形参 title 接到这个字符串。',
      'title = title 只是局部变量自己赋给自己，实例上没有 title。',
      '栈帧结束，实例仍然是空的。',
      'print(v.title) 找不到属性，高亮这一句，抛出 AttributeError。',
    ][phase];
  }
  return [
    '同样传入 "Python入门"。',
    'self.title = title 在实例上创建 title。',
    '栈帧消失，属性留在实例上。',
    'print(v.title) 得到 Python入门。',
  ][phase];
}

function videoView(trace: 'bug' | 'fix', phase: number, ranOk: boolean): OopView {
  const showAttr = trace === 'fix' && phase >= 1;
  const frame = phase <= 1;
  const err = trace === 'bug' && phase === 3;
  return {
    banner: ranOk ? '当前代码已能创建 title' : err ? 'AttributeError' : undefined,
    boxes: [
      box('v', 24, 160, 64, 44, 'v', [], phase >= 0),
      box(
        'inst',
        150,
        140,
        240,
        showAttr ? 88 : 64,
        'Video 实例',
        showAttr ? [line('t', 'title: "Python入门"', true)] : [line('empty', '（没有 title）', err)],
        true,
        err,
      ),
      box(
        'frame',
        460,
        130,
        300,
        120,
        '__init__ 调用',
        [
          line('s', 'self → 新实例'),
          line('a', phase >= 1 && trace === 'bug' ? 'title = title' : 'title = "Python入门"', phase >= 1),
        ],
        frame,
        true,
        true,
      ),
      box('bad', 460, 280, 360, 64, 'print(v.title)', [line('e', err ? '属性不存在' : '准备访问')], phase >= 2, err),
    ],
    edges: [
      edge('ev', 88, 182, 150, 180, true),
      edge('es', 460, 180, 390, 180, frame, false, true),
    ],
  };
}

function lightCaption(trace: 'bug' | 'fix', phase: number) {
  if (trace === 'bug') {
    return [
      'lamp 已经有 state = False。',
      'lamp.turn_on() 会绑定成 Light.turn_on(lamp)。',
      '实际传入 1 个实例，函数形参是 0 个。绑定失败。',
      '方法体还没执行，state 仍是 False。',
    ][phase];
  }
  return [
    '修正后 turn_on(self) 可以接收实例。',
    'lamp.turn_on() 与 Light.turn_on(lamp) 把同一个实例交给 self。',
    'self 引用 lamp 的实例。',
    'self.state = True，灯的状态从 False 变成 True。',
  ][phase];
}

function lightView(trace: 'bug' | 'fix', phase: number): OopView {
  const on = trace === 'fix' && phase >= 3;
  const clash = trace === 'bug' && phase >= 2;
  return {
    banner: clash ? 'TypeError：形参不够' : on ? 'state → True' : undefined,
    boxes: [
      box('lamp', 24, 40, 80, 44, 'lamp', [], true),
      box('inst', 160, 24, 230, 88, 'Light 实例', [line('st', `state: ${on ? 'True' : 'False'}`, on)], true, on),
      box('call', 460, 24, 420, 72, '实例调用', [line('eq', 'lamp.turn_on()  ≡  Light.turn_on(lamp)')], phase >= 1, phase === 1),
      box(
        'bind',
        460,
        140,
        420,
        100,
        '参数绑定',
        trace === 'bug'
          ? [line('got', '传入：lamp 的实例', clash), line('need', 'turn_on() 没有形参', clash)]
          : [line('self', 'self → lamp 的实例', phase >= 2)],
        phase >= 2,
        clash || (trace === 'fix' && phase >= 2),
      ),
    ],
    edges: [edge('e', 104, 62, 160, 60, true), edge('b', 560, 96, 560, 140, phase >= 2, false, clash)],
  };
}

function Ctrl({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      className="rounded-full border border-border-light px-3 py-1 text-base text-text-primary"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
    >
      {children}
    </button>
  );
}
