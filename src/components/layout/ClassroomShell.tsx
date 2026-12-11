import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useLessonAnalytics } from '../../analytics/useLessonAnalytics';
import { useSceneEngine } from '../../engine/SceneEngine';
import type { Scene } from '../../types/scene';
import { ClassroomHeader } from './ClassroomHeader';
import { ClassroomFooter } from './ClassroomFooter';
import { TeachingStage } from '../stage/TeachingStage';
import { PythonPlayground } from '../playground/PythonPlayground';
import { PairedPlayground } from '../playground/PairedPlayground';
import { KeyboardShortcuts } from '../controls/KeyboardShortcuts';
import { AnnotationCanvas } from '../controls/AnnotationCanvas';

const DEFAULT_RIGHT_PCT = 38;
const MIN_RIGHT_PCT = 28;
const MAX_RIGHT_PCT = 72;
const SPLITTER_PX = 10;

function splitPreset(scene: Scene, paired: boolean, drill: boolean, editorLeft: boolean) {
  const content = scene.content;
  if (paired) return { id: 'paired', pct: 50 };
  if (drill) return { id: 'drill', pct: 58 };
  if (content.recursionTrace || content.hanoiTrace) return { id: 'trace', pct: 50 };
  if (content.petGame === 'play') return { id: 'pet-play', pct: 34 };
  if (content.petIntro || content.oopFlow || content.oopDrill || content.oopNext || content.selfBind || content.petLive) {
    return { id: 'oop', pct: 64 };
  }
  if (content.flowDiagram || content.stepRun) return { id: 'flow', pct: 50 };
  if (content.starFlow && editorLeft) return { id: 'star', pct: 40 };
  if (content.image && editorLeft) return { id: 'image', pct: 58 };
  if (editorLeft) return { id: 'editor-left', pct: 42 };
  return { id: 'stage-left', pct: DEFAULT_RIGHT_PCT };
}

export function ClassroomShell() {
  useLessonAnalytics();
  const { dispatch, scene } = useSceneEngine();
  const editorOnly = Boolean(scene.editorOnly);
  const paired = Boolean(scene.pairedCode);
  const isFullscreenLayout = scene.layout === 'fullscreen' && !editorOnly;
  const editorLeft = scene.editorSide === 'left';
  const drill = Boolean(scene.content.loopDrill);
  const mainRef = useRef<HTMLElement>(null);
  const overrides = useRef<Record<string, number>>({});
  const [rightPct, setRightPct] = useState(DEFAULT_RIGHT_PCT);
  const rightPctRef = useRef(rightPct);
  rightPctRef.current = rightPct;
  const [isDragging, setIsDragging] = useState(false);
  const [annotationActive, setAnnotationActive] = useState(false);
  const preset = useMemo(
    () => splitPreset(scene, paired, drill, editorLeft),
    [scene, paired, drill, editorLeft],
  );
  const presetIdRef = useRef(preset.id);
  presetIdRef.current = preset.id;

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen();
      dispatch({ type: 'SET_FULLSCREEN', value: true });
    } else {
      void document.exitFullscreen();
      dispatch({ type: 'SET_FULLSCREEN', value: false });
    }
  }, [dispatch]);

  const handleRun = useCallback(() => {
    const run = (window as unknown as { __pyclassRun?: () => void }).__pyclassRun;
    run?.();
  }, []);

  useEffect(() => {
    setRightPct(overrides.current[preset.id] ?? preset.pct);
  }, [preset.id, preset.pct]);

  const handleSplitterPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const main = mainRef.current;
    if (!main) return;

    const startX = e.clientX;
    const startPct = rightPctRef.current;
    const mainWidth = main.getBoundingClientRect().width;
    if (mainWidth <= 0) return;

    setIsDragging(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onMove = (ev: PointerEvent) => {
      const deltaPct = ((ev.clientX - startX) / mainWidth) * 100;
      const next = Math.min(MAX_RIGHT_PCT, Math.max(MIN_RIGHT_PCT, startPct - deltaPct));
      rightPctRef.current = next;
      setRightPct(next);
    };

    const onUp = () => {
      overrides.current[presetIdRef.current] = rightPctRef.current;
      setIsDragging(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }, []);

  return (
    <div className="classroom-grid h-full">
      <ClassroomHeader
        annotationActive={annotationActive}
        onToggleAnnotation={() => setAnnotationActive((value) => !value)}
        onToggleFullscreen={toggleFullscreen}
      />

      <main
        ref={mainRef}
        className="grid min-h-0 overflow-hidden"
        style={
          isFullscreenLayout || editorOnly
            ? undefined
            : { gridTemplateColumns: editorLeft ? `${100 - rightPct}% ${SPLITTER_PX}px ${rightPct}%` : `minmax(0, 1fr) ${SPLITTER_PX}px ${rightPct}%` }
        }
      >
        {paired && !isFullscreenLayout ? (
          <>
            <div className="min-h-0 overflow-hidden">
              <PythonPlayground />
            </div>
            <Splitter
              isDragging={isDragging}
              rightPct={rightPct}
              onPointerDown={handleSplitterPointerDown}
            />
            <div className="min-h-0 overflow-hidden">
              <PairedPlayground />
            </div>
          </>
        ) : editorOnly ? (
          <div className="min-h-0 overflow-hidden">
            <PythonPlayground />
          </div>
        ) : editorLeft && !isFullscreenLayout ? (
          <>
            <div className="min-h-0 overflow-hidden">
              <PythonPlayground />
            </div>
            <Splitter
              isDragging={isDragging}
              rightPct={rightPct}
              onPointerDown={handleSplitterPointerDown}
            />
            <div className="min-h-0 overflow-hidden">
              <TeachingStage />
            </div>
          </>
        ) : (
          <>
            <div className="min-h-0 overflow-hidden">
              <TeachingStage />
            </div>
            {!isFullscreenLayout && (
              <>
                <Splitter
                  isDragging={isDragging}
                  rightPct={rightPct}
                  onPointerDown={handleSplitterPointerDown}
                />
                <div className="min-h-0 overflow-hidden">
                  <PythonPlayground />
                </div>
              </>
            )}
          </>
        )}
      </main>

      <ClassroomFooter />
      <AnnotationCanvas
        active={annotationActive}
        sceneId={scene.id}
        onActiveChange={setAnnotationActive}
      />
      <KeyboardShortcuts
        annotationActive={annotationActive}
        onRun={handleRun}
        onToggleAnnotation={() => setAnnotationActive((value) => !value)}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}

function Splitter({
  isDragging,
  rightPct,
  onPointerDown,
}: {
  isDragging: boolean;
  rightPct: number;
  onPointerDown: (e: ReactPointerEvent<HTMLDivElement>) => void;
}) {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="左右拖动，调整讲台与代码区宽度"
      aria-valuenow={Math.round(rightPct)}
      aria-valuemin={MIN_RIGHT_PCT}
      aria-valuemax={MAX_RIGHT_PCT}
      className={`relative z-10 cursor-col-resize touch-none ${
        isDragging ? 'bg-accent' : 'bg-classroom-border hover:bg-accent/70'
      }`}
      onPointerDown={onPointerDown}
    >
      <span
        className={`absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-lg border px-1.5 py-1 leading-none shadow-card ${
          isDragging
            ? 'border-accent bg-accent text-white'
            : 'border-classroom-border bg-classroom-stage text-text-secondary'
        }`}
      >
        <span className="text-[14px]" aria-hidden>
          ↔
        </span>
        <span className="mt-0.5 whitespace-nowrap text-[14px]">左右拖动</span>
      </span>
    </div>
  );
}
