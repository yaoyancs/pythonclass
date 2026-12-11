import { useEffect, useState } from 'react';
import { useSceneEngine } from '../../engine/SceneEngine';
import { useStageAdvance } from '../../hooks/useStageAdvance';
import { PredictPanel } from './PredictPanel';
import { RevealPanel } from './RevealPanel';
import { VotePanel } from './VotePanel';
import { BreakPanel } from './BreakPanel';
import { SummaryPanel } from './SummaryPanel';
import { HintPanel } from './HintPanel';
import { HumanReviewPanel } from './HumanReviewPanel';
import { AIReviewerPanel } from '../ai/AIReviewerPanel';
import {
  CatalogList,
  GradeTable,
  InfoCardGrid,
  SceneGallery,
  SceneSideImage,
  SceneSideImages,
  ScheduleList,
} from './CourseInfoBlocks';
import { LearningFlowStage } from './LearningFlowStage';
import { HistoryDialogueStage } from './HistoryDialogueStage';
import { DialoguePipelineStage } from './DialoguePipelineStage';
import { TranslateStackStage } from './TranslateStackStage';
import { MachineLangStage } from './MachineLangStage';
import { AssemblyLangStage } from './AssemblyLangStage';
import { HighLevelCompareStage } from './HighLevelCompareStage';
import { DigestPipelineStage } from './DigestPipelineStage';
import { TiobeRankStage } from './TiobeRankStage';
import { LanguageTimelineStage } from './LanguageTimelineStage';
import { WhyPythonCompareStage } from './WhyPythonCompareStage';
import { BigDataPathStage } from './BigDataPathStage';
import { PythonProsStage } from './PythonProsStage';
import { PythonFatherStage } from './PythonFatherStage';
import { PythonDesignStage } from './PythonDesignStage';
import { PythonBriefHistoryStage } from './PythonBriefHistoryStage';
import { RuntimeModelStage } from './RuntimeModelStage';
import { PythonEnvStage } from './PythonEnvStage';
import { CompileVsInterpretStage } from './CompileVsInterpretStage';
import { PythonVersionStage } from './PythonVersionStage';
import { PythonInstallStage } from './PythonInstallStage';
import { PythonVerifyStage } from './PythonVerifyStage';
import { ReplDemoStage } from './ReplDemoStage';
import { StepExecStage } from './StepExecStage';
import { StarFlowStage } from './StarFlowStage';
import { TypedDemoStage } from './TypedDemoStage';
import { ExprOrderStage } from './ExprOrderStage';
import { SyntaxRulesStage } from './SyntaxRulesStage';
import { IdentifiersStage } from './IdentifiersStage';
import { VarModelStage } from './VarModelStage';
import { IpoStage } from './IpoStage';
import { WhyNeedVarStage } from './WhyNeedVarStage';
import { OopStage } from './OopStage';
import { OopNextStage } from './OopNextStage';
import { OopDrillStage } from './OopDrillStage';
import { OopLabStage } from './OopLabStage';
import { PetIntroStage } from './PetIntroStage';
import { VarDefinitionStage } from './VarDefinitionStage';
import { AssignIntroStage } from './AssignIntroStage';
import { BindingModelStage } from './BindingModelStage';
import { TypeMapStage } from './TypeMapStage';
import { ContainerMapStage } from './ContainerMapStage';
import { SyntaxMapStage } from './SyntaxMapStage';
import { TypeProbeStage } from './TypeProbeStage';
import { IntFloatStage } from './IntFloatStage';
import { VarPredictStage } from './VarPredictStage';
import { InputFlowStage } from './InputFlowStage';
import { QuestionCascadeStage } from './QuestionCascadeStage';
import { CodeChoiceStage } from './CodeChoiceStage';
import { OnceVsProgramStage } from './OnceVsProgramStage';
import { AiLiveCodeStage } from './AiLiveCodeStage';
import { MethodVerifyStage } from './MethodVerifyStage';
import { WhyLearnWrapStage } from './WhyLearnWrapStage';
import { FinalVerdictStage } from './FinalVerdictStage';
import { NameLinkStage } from './NameLinkStage';
import { StringBoardStage } from './StringBoardStage';
import { PlaylistBoardStage } from './PlaylistBoardStage';
import { PlayCountsStage } from './PlayCountsStage';
import { PlaylistFormStage } from './PlaylistFormStage';
import { StepRunStage } from './StepRunStage';
import { RecursionTraceStage } from './RecursionTraceStage';
import { HanoiTraceStage } from './HanoiTraceStage';
import { StringCutStage } from './StringCutStage';
import { StringTemplateStage } from './StringTemplateStage';
import { StringCastStage } from './StringCastStage';
import { StringIdeaStage } from './StringIdeaStage';
import { StringForkStage } from './StringForkStage';
import { StringSliceStage } from './StringSliceStage';
import { BranchContestStage } from './BranchContestStage';
import { ConditionPathStage } from './ConditionPathStage';
import { VendPathStage } from './VendPathStage';
import { LoopPathStage } from './LoopPathStage';
import { LoopDrillStage } from './LoopDrillStage';
import { LoopDrillFlowsStage } from './LoopDrillFlowsStage';
import { LoopWrapStage } from './LoopWrapStage';
import { CodeBeatsStage } from './CodeBeatsStage';
import { TeachingScriptStage } from './TeachingScriptStage';
import { ReviewMapStage } from './ReviewMapStage';
import { ImportSwitchStage } from './ImportSwitchStage';
import { SelfBindStage } from './SelfBindStage';
import { PetLiveStage } from './PetLiveStage';
import { PetFilesStage, PetLoopStage, PetManageStage, PetPlayStage, PetRefactorStage } from './PetProjectStage';

export function TeachingStage() {
  const { scene, lesson, state, dispatch } = useSceneEngine();
  const clickLines = scene.content.clickLines ?? [];
  const clickReveal = useStageAdvance(scene.id, clickLines.length, clickLines.length > 0);
  const { content } = scene;
  const [beatPhase, setBeatPhase] = useState(0);
  useEffect(() => {
    setBeatPhase(0);
  }, [scene.id]);
  const isFullscreen = scene.layout === 'fullscreen';
  const dense = Boolean(
    content.teachingScript ||
      content.image ||
      content.images?.length ||
      content.gallery ||
      content.infoCards ||
      content.gridTable ||
      scene.prediction ||
      content.schedule ||
      content.gradeItems ||
      content.catalog ||
      content.learningFlow ||
      content.historyDialogue ||
      content.translateStack ||
      content.machineLang ||
      content.assemblyLang ||
      content.highLevelCompare ||
      content.digestPipeline ||
      content.tiobeRank ||
      content.languageTimeline ||
      content.whyPythonCompare ||
      content.bigDataPath ||
      content.pythonPros ||
      content.pythonFather ||
      content.pythonDesign ||
      content.pythonBriefHistory ||
      content.runtimeModel ||
      content.pythonEnv ||
      content.compileVsInterpret ||
      content.pythonVersion ||
      content.pythonInstall ||
      content.pythonVerify ||
      content.replDemo ||
      content.stepExec ||
      content.recursionTrace ||
      content.hanoiTrace ||
      content.typedDemo ||
      content.exprOrder ||
      content.syntaxRules ||
      content.identifiers ||
      content.varModel ||
      content.ipo ||
      content.whyNeedVar ||
      content.varDefinition ||
      content.assignIntro ||
      content.bindingModel ||
      content.typeMap ||
      content.containerMap ||
      content.syntaxMap ||
      content.typeProbe ||
      content.intFloat ||
      content.varPredict ||
      content.inputFlow ||
      content.questionCascade ||
      content.codeChoice ||
      content.onceVsProgram ||
      content.aiLiveCode ||
      content.methodVerify ||
      content.whyLearnWrap ||
      content.finalVerdict ||
      content.nameLink ||
      content.stringBoard ||
      content.playlistBoard ||
      content.stringIdea ||
      content.stringFork ||
      content.stringSlice ||
      content.branchContest ||
      content.conditionPath ||
      content.loopPath ||
      content.loopDrill ||
      content.loopDrillFlows ||
      content.loopWrap ||
      content.vendPath ||
      content.codeBeats,
  );
  const hasSideImage = Boolean(content.image || content.images?.length) && isFullscreen;
  const imageBesideText = hasSideImage && Boolean(
    content.body ||
      content.bulletPoints?.length ||
      clickLines.length ||
      content.images?.length,
  );
  const stackedImage = Boolean(content.image) && !isFullscreen;
  const compactWithMedia = Boolean(content.flowDiagram);
  const pinTop = Boolean(
    content.machineLang || content.translateStack || (content.historyDialogue && content.digestPipeline),
  );

  if (content.starFlow) {
    return (
      <section className="h-full overflow-hidden">
        <StarFlowStage kind={content.starFlow.kind} />
      </section>
    );
  }

  if (content.importSwitch) {
    return (
      <section className="h-full overflow-hidden">
        <ImportSwitchStage />
      </section>
    );
  }

  if (content.reviewMap) {
    return (
      <section className="h-full overflow-hidden">
        <ReviewMapStage mode={content.reviewMap.mode} sceneId={scene.id} tree={content.reviewMap.tree} />
      </section>
    );
  }

  if (content.selfBind) {
    return (
      <section className="h-full overflow-hidden">
        <SelfBindStage kind={content.selfBind} sceneId={scene.id} />
      </section>
    );
  }

  if (content.petLive) {
    return (
      <section className="h-full overflow-hidden">
        <PetLiveStage sceneId={scene.id} />
      </section>
    );
  }

  if (content.petGame) {
    const view = {
      play: <PetPlayStage />,
      loop: <PetLoopStage />,
      manage: <PetManageStage />,
      refactor: <PetRefactorStage />,
      files: <PetFilesStage />,
    }[content.petGame];
    return <section className="h-full overflow-hidden">{view}</section>;
  }

  if (content.petIntro) {
    return (
      <section className="h-full overflow-hidden">
        <PetIntroStage kind={content.petIntro} sceneId={scene.id} />
      </section>
    );
  }

  if (content.oopFlow) {
    return (
      <section className="h-full overflow-hidden">
        <OopStage kind={content.oopFlow} sceneId={scene.id} />
      </section>
    );
  }

  if (content.oopNext) {
    return (
      <section className="h-full overflow-hidden">
        <OopNextStage id={content.oopNext} sceneId={scene.id} />
      </section>
    );
  }

  if (content.oopDrill) {
    const lab = content.oopDrill === 'ex6';
    return (
      <section className="h-full overflow-hidden">
        {lab ? <OopLabStage id={content.oopDrill} /> : <OopDrillStage id={content.oopDrill} sceneId={scene.id} />}
      </section>
    );
  }

  return (
    <section
      className={`grid h-full overflow-hidden ${
        content.compareTable || content.gridTable
          ? 'items-start justify-items-stretch'
          : pinTop || content.flowDiagram || content.codeComparison || (content.bulletPoints && !content.headline)
            ? 'place-items-start'
            : 'place-items-center'
      } ${isFullscreen ? (pinTop || content.compareTable || content.gridTable ? 'px-8 pt-2 pb-2' : 'px-10 py-8') : scene.editorSide === 'left' ? (content.flowDiagram ? 'px-4 py-2' : 'px-6 py-6') : 'px-14 py-10'}`}
    >
      <div className={`w-full overflow-y-auto ${content.flowDiagram ? 'h-full' : 'max-h-full'}`}>
        {content.headline && (
          <h2
            className={`title-stage text-text-primary ${
              clickLines.length > 0 && !clickReveal.done ? 'cursor-pointer' : ''
            } ${
              imageBesideText
                ? 'whitespace-nowrap text-[clamp(1.75rem,4.6vw,3.75rem)] leading-[1.2]'
                : content.flowDiagram || content.gridTable
                  ? 'text-3xl leading-tight'
                : content.typeProbe || content.typeMap || content.containerMap || content.containerMap
                  ? 'text-[2.35rem] leading-tight'
                  : isFullscreen && !dense
                    ? 'text-stage-hero'
                    : 'text-stage-headline'
            }`}
            onClick={() => {
              if (clickLines.length > 0) clickReveal.advance();
            }}
          >
            {content.headline}
          </h2>
        )}
        {clickLines.length > 0 && (
          <div
            className={`mt-8 space-y-5 ${clickReveal.done ? '' : 'cursor-pointer'}`}
            onClick={() => clickReveal.advance()}
          >
            {clickLines.slice(0, clickReveal.phase).map((line) => (
              <p key={line} className="text-stage-sub font-medium text-text-primary">
                {line}
              </p>
            ))}
          </div>
        )}
        <div
          className={
            hasSideImage
              ? content.images?.length
                ? 'flex flex-col gap-6'
                : imageBesideText
                  ? `grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-start ${content.headline ? 'mt-8' : ''}`
                  : `flex flex-col items-center ${content.headline ? 'mt-8' : ''}`
              : ''
          }
        >
          <div className="min-w-0">
            {content.teachingScript && <TeachingScriptStage script={content.teachingScript} />}
            {stackedImage && content.image && <SceneSideImage image={content.image} stacked />}
            {content.stepRun && scene.code && (
              <StepRunStage sceneId={scene.id} code={scene.code.initial} />
            )}
            {content.recursionTrace && (
              <RecursionTraceStage sceneId={scene.id} config={content.recursionTrace} />
            )}
            {content.hanoiTrace && (
              <HanoiTraceStage sceneId={scene.id} config={content.hanoiTrace} />
            )}
            {content.flowDiagram && (
              <div className="mt-2 overflow-x-auto rounded-2xl bg-classroom-playground border border-classroom-border px-4 py-2 space-y-0.5 whitespace-pre font-mono text-sm leading-snug text-text-primary font-medium">
                {content.flowDiagram.map((line, index) => (
                  <div key={`${index}-${line}`} className={line.startsWith('#') ? 'text-highlight' : ''}>
                    {line || '\u00a0'}
                  </div>
                ))}
              </div>
            )}

            {content.promptQuote && (
              <blockquote className="mt-12 rounded-3xl bg-classroom-stage shadow-card border border-classroom-border px-8 py-7">
                <p className="text-sm uppercase tracking-[0.2em] font-semibold text-accent mb-3">
                  提示词
                </p>
                <p className="title-kai text-stage-sub text-text-primary leading-relaxed">
                  “{content.promptQuote}”
                </p>
              </blockquote>
            )}

            {content.question && (
              <p
                className={`stage-emphasis text-stage-body flex items-start gap-4 ${
                  content.promptQuote ? 'mt-16' : 'mt-8'
                }`}
              >
                {content.emoji && (
                  <span className="text-5xl leading-none shrink-0" aria-hidden>
                    {content.emoji}
                  </span>
                )}
                <span>{content.question}</span>
              </p>
            )}

            {content.body && scene.type !== 'summary' && (
              <p
                className={
                  content.images?.length
                    ? 'mt-2 text-3xl font-medium leading-snug text-text-primary'
                    : content.gridTable
                    ? 'mt-3 text-lg font-medium leading-snug text-text-primary'
                    : compactWithMedia
                    ? 'mt-3 text-lg font-medium leading-relaxed text-text-secondary'
                    : (content.bulletPoints?.length ?? 0) >= 5
                      ? 'mt-4 text-2xl font-medium leading-snug text-text-primary'
                      : 'text-stage-body mt-8 text-text-secondary font-medium'
                }
              >
                {content.body}
              </p>
            )}

            {content.bulletPoints && (
              <ul
                className={
                  content.images?.length
                    ? 'mt-3 space-y-2'
                    : compactWithMedia
                    ? 'mt-4 space-y-2.5'
                    : (content.bulletPoints.length ?? 0) >= 5
                      ? 'mt-6 space-y-3'
                      : 'mt-10 space-y-5'
                }
              >
                {content.bulletPoints.map((point) => (
                  <li
                    key={point}
                    className={`${
                      content.images?.length
                        ? 'text-2xl'
                        : compactWithMedia
                        ? 'text-lg'
                        : (content.bulletPoints?.length ?? 0) >= 5
                          ? 'text-2xl'
                          : 'text-stage-sub'
                    } font-medium flex items-baseline gap-4 text-text-primary`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-accent shrink-0 translate-y-[-0.28em]" />
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {content.afterRunPoints && state.sceneLocal.runCount > 0 && (
              <ul className="mt-10 space-y-5 timeline-node-in">
                {content.afterRunPoints.map((point) => (
                  <li
                    key={point}
                    className="text-stage-sub font-medium flex items-baseline gap-4 text-text-primary"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-accent shrink-0 translate-y-[-0.28em]" />
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {content.codeSnippet && (
              <pre className="mt-5 overflow-x-auto whitespace-pre-wrap break-words rounded-2xl border border-code-border bg-code-bg px-5 py-3.5 font-mono text-base leading-relaxed text-code-text shadow-card">
                {content.codeSnippet}
              </pre>
            )}

            {content.markedPoints && (
              <ul className="mt-10 space-y-5">
                {content.markedPoints.map((spans) => (
                  <li
                    key={spans.map((span) => span.text).join('')}
                    className="text-stage-sub font-medium flex items-baseline gap-4 text-text-primary"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-accent shrink-0 translate-y-[-0.28em]" />
                    <span>
                      {spans.map((span, index) =>
                        span.mark ? (
                          <span key={index} className="font-semibold text-error">
                            {span.text}
                          </span>
                        ) : (
                          <span key={index}>{span.text}</span>
                        ),
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {content.note && (
              <div className={content.note.title ? 'mt-10 border-t border-classroom-border pt-8' : 'mt-2'}>
                {content.note.title && (
                  <p className="text-stage-sub font-semibold text-text-primary">{content.note.title}</p>
                )}
                <ol className={`${content.note.title ? 'mt-4' : ''} space-y-4 list-decimal pl-10`}>
                  {content.note.points.map((point) => (
                    <li key={point} className="text-stage-sub font-medium text-text-secondary">
                      {point.split('\n').map((line, index) => (
                        <span
                          key={line}
                          className={index === 0 ? 'block font-semibold text-text-primary' : 'mt-2 block'}
                        >
                          {line}
                        </span>
                      ))}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {content.gridTable && (
              <table className={`${content.headline ? 'mt-4' : 'mt-1'} w-full table-fixed border-collapse text-center`}>
                <thead>
                  <tr className="border-b border-classroom-border text-text-secondary">
                    {content.gridTable.headers.map((header, index) => {
                      const isLabel = index === 0 || (content.gridTable!.headers[0] !== '' && header === content.gridTable!.headers[0]);
                      return (
                        <th
                          key={`${index}-${header}`}
                          className={`px-2 py-1.5 text-xl font-semibold ${isLabel ? 'text-left text-accent' : ''}`}
                        >
                          {header}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {content.gridTable.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-classroom-border/70">
                      {row.map((cell, index) => {
                        const header = content.gridTable!.headers[index] ?? '';
                        const isLabel = index === 0 || (content.gridTable!.headers[0] !== '' && header === content.gridTable!.headers[0]);
                        return (
                          <td
                            key={`${row[0]}-${index}`}
                            className={`px-2 py-1.5 text-xl text-text-primary ${isLabel ? 'text-left font-semibold text-accent' : ''}`}
                          >
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {content.compareTable && (
              <table className={`${content.headline ? 'mt-8' : 'mt-1'} w-full border-collapse text-left`}>
                <thead>
                  <tr className="border-b border-classroom-border text-text-secondary">
                    {content.compareTable.indexHeader && (
                      <th className="w-16 whitespace-nowrap py-1 pr-4 text-base font-semibold">{content.compareTable.indexHeader}</th>
                    )}
                    <th className="whitespace-nowrap py-1 pr-8 text-base font-semibold">{content.compareTable.leftHeader}</th>
                    <th className="py-1 text-base font-semibold">{content.compareTable.rightHeader}</th>
                  </tr>
                </thead>
                <tbody>
                  {content.compareTable.rows.map((row, index) => (
                    <tr key={row.left} className="border-b border-classroom-border/70">
                      {content.compareTable?.indexHeader && (
                        <td className="py-1 pr-4 text-base text-text-secondary">{index + 1}</td>
                      )}
                      <td className="whitespace-nowrap py-1 pr-8 font-mono text-base text-text-primary">{row.left}</td>
                      <td className="py-1 text-base text-text-primary">{row.right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {content.codeComparison && (
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[content.codeComparison.left, content.codeComparison.right].map((side) => (
                  <div key={side.label} className="rounded-xl border border-code-border overflow-hidden">
                    <div className="bg-code-bg border-b border-code-border px-4 py-2 text-sm text-code-muted">
                      {side.label}
                    </div>
                    <pre className="bg-code-bg p-4 text-base font-mono text-code-text overflow-x-auto whitespace-pre-wrap">
                      {side.code}
                    </pre>
                  </div>
                ))}
              </div>
            )}

            {content.catalog && (
              <CatalogList
                items={content.catalog}
                onSelect={(item) => {
                  const target = lesson.scenes.findIndex((s) => s.partId === item.index);
                  if (target >= 0) dispatch({ type: 'GOTO_SCENE', index: target });
                }}
              />
            )}
            {content.schedule && <ScheduleList blocks={content.schedule} />}
            {content.infoCards && <InfoCardGrid cards={content.infoCards} />}
            {content.gradeItems && <GradeTable items={content.gradeItems} />}
            {content.learningFlow && (
              <LearningFlowStage flow={content.learningFlow} sceneId={scene.id} />
            )}
            {content.historyDialogue && content.digestPipeline ? (
              <DialoguePipelineStage
                dialogue={content.historyDialogue}
                pipeline={content.digestPipeline}
                sceneId={scene.id}
              />
            ) : (
              <>
                {content.historyDialogue && (
                  <HistoryDialogueStage dialogue={content.historyDialogue} sceneId={scene.id} />
                )}
                {content.digestPipeline && (
                  <DigestPipelineStage content={content.digestPipeline} sceneId={scene.id} />
                )}
              </>
            )}
            {content.translateStack && (
              <TranslateStackStage stack={content.translateStack} sceneId={scene.id} />
            )}
            {content.machineLang && (
              <MachineLangStage content={content.machineLang} sceneId={scene.id} />
            )}
            {content.assemblyLang && (
              <AssemblyLangStage content={content.assemblyLang} sceneId={scene.id} />
            )}
            {content.highLevelCompare && (
              <HighLevelCompareStage content={content.highLevelCompare} sceneId={scene.id} />
            )}
            {content.tiobeRank && (
              <TiobeRankStage content={content.tiobeRank} sceneId={scene.id} />
            )}
            {content.languageTimeline && (
              <LanguageTimelineStage content={content.languageTimeline} sceneId={scene.id} />
            )}
            {content.whyPythonCompare && (
              <WhyPythonCompareStage content={content.whyPythonCompare} sceneId={scene.id} />
            )}
            {content.bigDataPath && (
              <BigDataPathStage content={content.bigDataPath} sceneId={scene.id} />
            )}
            {content.pythonPros && (
              <PythonProsStage content={content.pythonPros} sceneId={scene.id} />
            )}
            {content.pythonFather && (
              <PythonFatherStage content={content.pythonFather} sceneId={scene.id} />
            )}
            {content.pythonDesign && (
              <PythonDesignStage content={content.pythonDesign} sceneId={scene.id} />
            )}
            {content.pythonBriefHistory && (
              <PythonBriefHistoryStage content={content.pythonBriefHistory} sceneId={scene.id} />
            )}
            {content.runtimeModel && (
              <RuntimeModelStage content={content.runtimeModel} sceneId={scene.id} />
            )}
            {content.pythonEnv && (
              <PythonEnvStage content={content.pythonEnv} sceneId={scene.id} />
            )}
            {content.compileVsInterpret && (
              <CompileVsInterpretStage content={content.compileVsInterpret} sceneId={scene.id} />
            )}
            {content.pythonVersion && (
              <PythonVersionStage content={content.pythonVersion} sceneId={scene.id} />
            )}
            {content.pythonInstall && (
              <PythonInstallStage content={content.pythonInstall} sceneId={scene.id} />
            )}
            {content.pythonVerify && (
              <PythonVerifyStage content={content.pythonVerify} sceneId={scene.id} />
            )}
            {content.replDemo && <ReplDemoStage content={content.replDemo} sceneId={scene.id} />}
            {content.stepExec && <StepExecStage content={content.stepExec} sceneId={scene.id} />}
            {content.typedDemo && <TypedDemoStage content={content.typedDemo} sceneId={scene.id} />}
            {content.exprOrder && <ExprOrderStage content={content.exprOrder} />}
            {content.syntaxRules && (
              <SyntaxRulesStage content={content.syntaxRules} sceneId={scene.id} />
            )}
            {content.identifiers && (
              <IdentifiersStage content={content.identifiers} sceneId={scene.id} />
            )}
            {content.varModel && <VarModelStage content={content.varModel} sceneId={scene.id} />}
            {content.ipo && <IpoStage content={content.ipo} sceneId={scene.id} />}
            {content.whyNeedVar && (
              <WhyNeedVarStage content={content.whyNeedVar} sceneId={scene.id} />
            )}
            {content.varDefinition && (
              <VarDefinitionStage content={content.varDefinition} sceneId={scene.id} />
            )}
            {content.assignIntro && (
              <AssignIntroStage content={content.assignIntro} sceneId={scene.id} />
            )}
            {content.bindingModel && (
              <BindingModelStage content={content.bindingModel} sceneId={scene.id} />
            )}
            {content.typeMap && <TypeMapStage />}
            {content.containerMap && <ContainerMapStage />}
            {content.syntaxMap && <SyntaxMapStage content={content.syntaxMap} />}
            {content.typeProbe && (
              <TypeProbeStage content={content.typeProbe} sceneId={scene.id} />
            )}
            {content.intFloat && (
              <IntFloatStage content={content.intFloat} sceneId={scene.id} />
            )}
            {content.varPredict && (
              <VarPredictStage content={content.varPredict} sceneId={scene.id} />
            )}
            {content.inputFlow && (
              <InputFlowStage content={content.inputFlow} sceneId={scene.id} />
            )}
            {content.questionCascade && (
              <QuestionCascadeStage content={content.questionCascade} sceneId={scene.id} />
            )}
            {content.codeChoice && (
              <CodeChoiceStage content={content.codeChoice} sceneId={scene.id} />
            )}
            {content.onceVsProgram && (
              <OnceVsProgramStage content={content.onceVsProgram} sceneId={scene.id} />
            )}
            {content.aiLiveCode && (
              <AiLiveCodeStage content={content.aiLiveCode} sceneId={scene.id} />
            )}
            {content.methodVerify && (
              <MethodVerifyStage content={content.methodVerify} sceneId={scene.id} />
            )}
            {content.whyLearnWrap && (
              <WhyLearnWrapStage content={content.whyLearnWrap} sceneId={scene.id} />
            )}
            {content.finalVerdict && (
              <FinalVerdictStage content={content.finalVerdict} sceneId={scene.id} />
            )}
            {content.nameLink && (
              <NameLinkStage content={content.nameLink} sceneId={scene.id} />
            )}
            {content.stringBoard && (
              <StringBoardStage content={content.stringBoard} sceneId={scene.id} />
            )}
            {content.playlistBoard && (
              <PlaylistBoardStage content={content.playlistBoard} sceneId={scene.id} />
            )}
            {content.playCountsApp && <PlayCountsStage />}
            {content.playlistFormApp && <PlaylistFormStage />}
            {content.stringCut && (
              <StringCutStage content={content.stringCut} sceneId={scene.id} />
            )}
            {content.stringTemplate && (
              <StringTemplateStage content={content.stringTemplate} sceneId={scene.id} />
            )}
            {content.stringCast && (
              <StringCastStage content={content.stringCast} sceneId={scene.id} />
            )}
            {content.stringIdea && (
              <StringIdeaStage content={content.stringIdea} sceneId={scene.id} />
            )}
            {content.stringFork && (
              <StringForkStage content={content.stringFork} sceneId={scene.id} />
            )}
            {content.stringSlice && (
              <StringSliceStage content={content.stringSlice} sceneId={scene.id} />
            )}
            {content.branchContest && (
              <BranchContestStage content={content.branchContest} sceneId={scene.id} />
            )}
            {content.conditionPath && (
              <ConditionPathStage content={content.conditionPath} sceneId={scene.id} />
            )}
            {content.loopPath && <LoopPathStage content={content.loopPath} sceneId={scene.id} />}
            {content.loopDrill && <LoopDrillStage content={content.loopDrill} />}
            {content.loopDrillFlows && <LoopDrillFlowsStage content={content.loopDrillFlows} />}
            {content.loopWrap && <LoopWrapStage content={content.loopWrap} />}
            {content.vendPath && <VendPathStage content={content.vendPath} sceneId={scene.id} />}

            {content.codeBeats && (
              <CodeBeatsStage content={content.codeBeats} sceneId={scene.id} onPhase={setBeatPhase} />
            )}
            {content.gallery && (
              <SceneGallery images={content.gallery} links={content.galleryLinks} />
            )}
          </div>
          {content.images?.length && isFullscreen ? (
            <SceneSideImages images={content.images} />
          ) : (
            content.image && isFullscreen && <SceneSideImage image={content.image} />
          )}
        </div>

        {beatPhase === 0 && (scene.prediction || scene.requiresPrediction) && <PredictPanel />}
        {scene.content.voteOptions && <VotePanel />}
        {scene.type === 'break' && <BreakPanel />}
        {scene.type === 'summary' && <SummaryPanel />}
        <HintPanel />
        <HumanReviewPanel />
        {(scene.type === 'challenge' || scene.type === 'aiReview') && <AIReviewerPanel />}
        {beatPhase === 0 && scene.type !== 'summary' && <RevealPanel />}
      </div>
    </section>
  );
}
