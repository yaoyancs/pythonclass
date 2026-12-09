import { useState, useSyncExternalStore } from 'react';
import { useSceneEngine } from '../../engine/SceneEngine';
import { getBeatPhase, subscribeBeatPhase } from '../../hooks/useStageAdvance';
import { teacherCue } from '../../data/teacher/finaleScripts';
import { oopStep } from '../../data/parts/shop-class/oopFlow';
import { nextStep } from '../../data/parts/oop-next/flow';
import { selfStep, type SelfKind } from '../../data/parts/self-bind/flow';
import { LIVE_STEPS } from '../../data/parts/pet-live/flow';
import { petStep } from '../../data/parts/shop-class/petIntro';
import { Button } from '../ui/Button';

export function TeacherScriptButton() {
  const [open, setOpen] = useState(false);
  const { scene } = useSceneEngine();
  const beat = useSyncExternalStore(subscribeBeatPhase, getBeatPhase, getBeatPhase);
  const cue = teacherCue(scene.id);
  const beatLine = beatScript(scene.content, beat);

  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => setOpen((value) => !value)}>
        {open ? '关闭讲稿' : '讲稿'}
      </Button>
      {open && (
        <span className="relative">
        <div className="absolute bottom-full left-0 z-[80] mb-2 max-h-[70vh] w-[min(52rem,92vw)] overflow-y-auto rounded-2xl border border-classroom-border bg-white p-4 text-left shadow-card">
          <p className="text-sm text-text-secondary">教师讲稿 · 不投在学生页面上</p>
          <h3 className="mt-1 text-xl font-semibold text-text-primary">{scene.title || '本页'}</h3>
          {cue ? (
            <div className="mt-3 space-y-2 text-base leading-snug text-text-primary">
              <Line label="时长" text={cue.minutes} />
              <Line label="目标" text={cue.goal} />
              <Line label="衔接" text={cue.bridge} />
              <List label="讲授" items={cue.say} />
              <List label="提问" items={cue.ask} />
              <List label="易错" items={cue.mistakes} />
              <List label="演示" items={cue.demo} />
              <Line label="何时操作" text={cue.when} />
              <Line label="预期" text={cue.expect} />
              <Line label="收束" text={cue.summary} />
            </div>
          ) : (
            <p className="mt-3 text-base text-text-secondary">这一页使用原来的分步提示。</p>
          )}
          {beatLine && <p className="mt-3 border-t border-classroom-border pt-2 text-base text-text-primary">当前一步：{beatLine}</p>}
        </div>
        </span>
      )}
    </>
  );
}

function Line({ label, text }: { label: string; text: string }) {
  return (
    <p>
      <span className="font-semibold text-accent">{label}　</span>
      {text}
    </p>
  );
}

function List({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="font-semibold text-accent">{label}</p>
      <ul className="list-disc pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function beatScript(content: { oopFlow?: string; oopNext?: string; selfBind?: string; petLive?: string; petIntro?: string }, beat: number): string | undefined {
  if (content.selfBind) return selfStep(content.selfBind as SelfKind, beat).script;
  if (content.petLive) return LIVE_STEPS[Math.min(beat, LIVE_STEPS.length - 1)]?.script;
  if (content.oopNext) return nextStep(content.oopNext, beat).script;
  if (content.oopFlow) return oopStep(content.oopFlow as 'builtin', beat).script;
  if (content.petIntro) return petStep(content.petIntro as 'one', beat).script;
  return undefined;
}
