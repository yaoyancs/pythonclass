import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  COURSE,
  lectureHomeworkPath,
  lectureLabel,
  lecturePath,
  type LectureMeta,
} from '../data/course';
import { LECTURES } from '../data/lessons';
import { CURRENT_OFFERING } from '../data/offerings';
import { HomeTeacherBar } from '../components/controls/HomeTeacherBar';

function groupSharedNumber(lectures: LectureMeta[]): LectureMeta[][] {
  const rows: LectureMeta[][] = [];
  for (const lecture of lectures) {
    const last = rows[rows.length - 1];
    if (last && last[0]?.number === lecture.number) {
      last.push(lecture);
      last.sort((a, b) => Number(Boolean(a.label)) - Number(Boolean(b.label)));
    } else {
      rows.push([lecture]);
    }
  }
  return rows;
}

function lectureIndex(lecture: LectureMeta): string {
  const label = lectureLabel(lecture);
  return /^\d+$/.test(label) ? label.padStart(2, '0') : label;
}

function HomeworkLink({ lecture }: { lecture: LectureMeta }) {
  if (!lecture.homework) return null;
  const label = lecture.homeworkLinkLabel ?? '作业';
  const major = lecture.number === 9;
  return (
    <Link
      to={lectureHomeworkPath(lecture.id)}
      className={`justify-self-end whitespace-nowrap text-right text-[0.9em] underline underline-offset-2 ${
        major
          ? 'font-semibold text-error decoration-error/40 hover:decoration-error'
          : 'text-accent decoration-accent/30 hover:decoration-accent'
      }`}
    >
      {label}
    </Link>
  );
}

const SHELL = 'mx-auto w-full max-w-[min(96vw,80rem)] px-[1.15em] sm:px-[2.2em]';
const INDEX = 'text-right font-mono text-[0.9em] font-medium tabular-nums leading-none';
const TITLE = 'title-stage min-w-0 truncate text-[1em] leading-none';
const ROW =
  'grid grid-cols-[3.6em_minmax(8em,0.32fr)_minmax(0,1fr)_6em] items-center gap-x-[0.7em] px-[1.15em] py-[0.55em]';

function FeaturedLecture({ lecture, kicker }: { lecture: LectureMeta; kicker: string }) {
  return (
    <Link to={lecturePath(lecture.id)} className={`home-feature group ${ROW}`}>
      <span className={`${INDEX} text-accent-muted`}>{lectureIndex(lecture)}</span>
      <span className={`${TITLE} text-code-text`}>{lecture.title}</span>
      <span className="min-w-0 flex-1 truncate text-[0.8em] text-accent-muted/90">{kicker}</span>
      <span className="justify-self-end whitespace-nowrap text-right text-[0.9em] text-accent-muted underline decoration-white/35 underline-offset-2 group-hover:text-white group-hover:decoration-white">
        进入课堂
      </span>
    </Link>
  );
}

function LectureRow({ lecture, dimmed = false }: { lecture: LectureMeta; dimmed?: boolean }) {
  return (
    <div className={`${ROW} hover:bg-[#eef4f1]`}>
      <Link to={lecturePath(lecture.id)} className="contents group">
        <span className={`${INDEX} ${dimmed ? 'text-text-secondary/50' : 'text-accent'}`}>
          {lectureIndex(lecture)}
        </span>
        <span
          className={`${TITLE} ${
            dimmed ? 'text-text-secondary group-hover:text-text-primary' : 'text-text-primary group-hover:text-accent'
          }`}
        >
          {lecture.title}
        </span>
        <span className="min-w-0 truncate text-[0.8em] text-text-secondary">{lecture.blurb ?? ''}</span>
      </Link>
      {lecture.homework ? <HomeworkLink lecture={lecture} /> : <span />}
    </div>
  );
}

function LectureGroup({ row }: { row: LectureMeta[] }) {
  return (
    <div className={row.length > 1 ? 'divide-y divide-[#e6eee9]' : undefined}>
      {row.map((lecture) => (
        <LectureRow key={lecture.id} lecture={lecture} dimmed={!lecture.ready} />
      ))}
    </div>
  );
}

const TOPICS = [
  { to: '/lesson/branch-contest', title: '多分支条件控制', note: '第3讲' },
  { to: '/lesson/string-slicing', title: '字符串切片', note: '第2讲' },
] as const;

export function HomePage() {
  const [logoAvailable, setLogoAvailable] = useState(true);
  const ready = LECTURES.filter((lecture) => lecture.ready);
  const currentNumber = CURRENT_OFFERING.currentLectureNumber ?? ready.at(-1)?.number;
  const current = ready
    .filter((lecture) => lecture.number === currentNumber)
    .slice()
    .sort((a, b) => Number(Boolean(a.label)) - Number(Boolean(b.label)));
  const earlierReady = ready
    .filter((lecture) => currentNumber !== undefined && lecture.number < currentNumber)
    .slice()
    .reverse();
  const upcoming = LECTURES.filter(
    (lecture) => !lecture.ready || (currentNumber !== undefined && lecture.number > currentNumber),
  );
  const kicker =
    upcoming.length === 0 && currentNumber === COURSE.totalLectures
      ? '课程exit()，创意while True'
      : '本讲';

  return (
    <div className="home-type flex min-h-full flex-col bg-[#f4f7f5]">
      <header className="sticky top-0 z-20 border-b border-[#e6eee9] bg-[#f4f7f5]/95 backdrop-blur-sm">
        <div className={`flex items-center gap-[0.7em] py-[0.7em] ${SHELL}`}>
          {logoAvailable ? (
            <img
              src="/logo.png"
              alt={COURSE.university}
              className="h-[3.2em] w-auto shrink-0 object-contain"
              onError={() => setLogoAvailable(false)}
            />
          ) : (
            <span className="title-stage shrink-0 text-[1em] text-accent">{COURSE.university}</span>
          )}
          <img src="/python-logo.svg" alt="" className="h-[1.85em] w-[1.85em] shrink-0 object-contain" />
          <div className="min-w-0 flex-1">
            <h1 className="title-stage truncate text-[1.15em] leading-tight text-text-primary">{COURSE.title}</h1>
            <p className="truncate text-[0.8em] leading-tight text-text-secondary/80">
              {CURRENT_OFFERING.term}
              <span className="mx-1.5 text-[#c5d2cb]">·</span>
              {COURSE.department}
              <span className="mx-1.5 text-[#c5d2cb]">·</span>
              {COURSE.teacher}
            </p>
          </div>
          <nav className="flex shrink-0 items-center gap-[1em]">
            <a
              href="https://pintia.cn/home"
              target="_blank"
              rel="noreferrer"
              className="text-[0.9em] font-medium text-accent hover:text-accent-hover"
            >
              PTA OJ练习
            </a>
            <Link to="/outline" className="text-[0.9em] font-medium text-accent hover:text-accent-hover">
              教学日历
            </Link>
          </nav>
        </div>
      </header>

      <main className={`w-full py-[1.15em] ${SHELL}`}>
        <section className="overflow-hidden rounded-2xl bg-white shadow-card">
          {current.length > 0 && (
            <div className={current.length > 1 ? 'divide-y divide-white/10' : undefined}>
              {current.map((lecture) => (
                <FeaturedLecture key={lecture.id} lecture={lecture} kicker={kicker} />
              ))}
            </div>
          )}
          {earlierReady.length > 0 && (
            <ol className="divide-y divide-[#e6eee9]">
              {groupSharedNumber(earlierReady).map((row) => (
                <li key={row.map((lecture) => lecture.id).join('-')}>
                  <LectureGroup row={row} />
                </li>
              ))}
            </ol>
          )}
          <div className="flex flex-wrap items-baseline gap-x-[1.15em] gap-y-[0.25em] border-t border-[#e6eee9] px-[1.15em] py-[0.55em]">
            <span className="text-[0.8em] text-text-secondary/70">专题</span>
            {TOPICS.map((topic) => (
              <Link key={topic.to} to={topic.to} className="text-[0.9em] text-accent hover:text-accent-hover">
                {topic.note} {topic.title}
              </Link>
            ))}
          </div>
        </section>

        {upcoming.length > 0 && (
          <section className="mt-4 overflow-hidden rounded-2xl bg-white shadow-card">
            <ol className="divide-y divide-[#e6eee9]">
              {groupSharedNumber(upcoming).map((row) => (
                <li key={row.map((lecture) => lecture.id).join('-')}>
                  <LectureGroup row={row} />
                </li>
              ))}
            </ol>
          </section>
        )}
      </main>

      <footer className={`border-t border-[#e6eee9] py-[0.7em] ${SHELL}`}>
        <div className="flex items-center justify-between gap-[1.5em]">
          <p className="whitespace-nowrap text-[0.85em] tracking-[0.06em] text-text-secondary">
            Python程序设计基础
            <span className="mx-[0.65em] text-[#c5d2cb]">·</span>
            交互式教学平台
          </p>
          <div className="flex shrink-0 items-center gap-[1.35em]">
            <p className="whitespace-nowrap text-[0.75em] tracking-[0.04em] text-text-secondary/70">
              Designed &amp; Developed by 姚艳© 2026
            </p>
            <HomeTeacherBar />
          </div>
        </div>
      </footer>
    </div>
  );
}
