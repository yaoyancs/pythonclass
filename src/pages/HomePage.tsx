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

function ReadyLectureLink({
  lecture,
  featured,
}: {
  lecture: LectureMeta;
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl bg-classroom-stage shadow-card border border-classroom-border ${
        featured ? 'px-10 py-8' : 'px-8 py-5'
      }`}
    >
      <Link
        to={lecturePath(lecture.id)}
        className="group flex items-center gap-6 transition-colors"
      >
        <div className="min-w-0 flex-1">
          {featured && (
            <p className="text-sm font-semibold tracking-[0.18em] text-accent mb-2">当前讲次</p>
          )}
          <p
            className={`title-stage text-text-primary group-hover:text-accent transition-colors ${
              featured ? 'text-4xl' : 'text-2xl'
            }`}
          >
            第 {lectureLabel(lecture)} 讲　{lecture.title}
          </p>
        </div>
        <span className="text-accent text-xl shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
          →
        </span>
      </Link>
      <p className={`text-text-secondary mt-2 ${featured ? 'text-xl' : 'text-base'}`}>
        {lecture.blurb}
        {lecture.homework && (
          <>
            <span className="mx-2 text-classroom-border">·</span>
            <Link
              to={lectureHomeworkPath(lecture.id)}
              className="text-error hover:underline underline-offset-4"
            >
              {lecture.homeworkLinkLabel ?? '本讲作业'}
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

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

  return (
    <div className="min-h-full classroom-grid">
      <header className="bg-classroom-stage border-b border-classroom-border">
        <div className="mx-auto max-w-5xl px-10 py-5 flex items-center gap-4">
          {logoAvailable ? (
            <img
              src="/logo.png"
              alt={COURSE.university}
              className="h-14 w-auto shrink-0 object-contain"
              onError={() => setLogoAvailable(false)}
            />
          ) : (
            <span className="title-stage text-lg text-accent shrink-0">{COURSE.university}</span>
          )}
          <span className="h-8 w-px bg-classroom-border shrink-0" aria-hidden />
          <p className="text-sm text-text-secondary">
            {COURSE.department}
            <span className="mx-2 text-classroom-border">|</span>
            {COURSE.title}
            <span className="mx-2 text-classroom-border">|</span>
            授课教师：{COURSE.teacher}
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-10 py-10">
        <div className="flex items-center gap-8">
          <img
            src="/python-logo.svg"
            alt="Python"
            className="h-28 w-28 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-[0.22em] text-accent">{COURSE.role}</p>
            <h1 className="title-stage text-6xl text-text-primary mt-3">{COURSE.title}</h1>
            <p className="text-xl text-text-secondary mt-4 font-medium">
              {CURRENT_OFFERING.term}
              <span className="mx-3 text-classroom-border">·</span>
              共 {COURSE.totalLectures} 讲
              <span className="mx-3 text-classroom-border">·</span>
              {COURSE.practiceNote.split(/(PTA)/).map((part, index) =>
                part === 'PTA' ? (
                  <a
                    key={index}
                    href="https://pintia.cn/home"
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline underline-offset-4"
                  >
                    PTA
                  </a>
                ) : (
                  part
                ),
              )}
              <span className="mx-3 text-classroom-border">·</span>
              <Link to="/outline" className="text-accent hover:underline underline-offset-4">
                教学日历
              </Link>
            </p>
          </div>
        </div>

        <section className="mt-6 grid grid-cols-2 gap-3">
          <Link
            to="/lesson/branch-contest"
            className="group flex items-center gap-3 rounded-2xl border border-accent/40 bg-accent-muted px-4 py-3 transition-colors hover:border-accent"
          >
            <div className="min-w-0 flex-1">
              <p className="title-stage text-xl text-text-primary group-hover:text-accent transition-colors">
                多分支条件控制
              </p>
              <p className="text-sm text-text-secondary">节选自《第3讲 条件控制》</p>
            </div>
            <span className="text-accent">→</span>
          </Link>
          <Link
            to="/lesson/string-slicing"
            className="group flex items-center gap-3 rounded-2xl border border-accent/40 bg-accent-muted px-4 py-3 transition-colors hover:border-accent"
          >
            <div className="min-w-0 flex-1">
              <p className="title-stage text-xl text-text-primary group-hover:text-accent transition-colors">
                字符串切片
              </p>
              <p className="text-sm text-text-secondary">节选自《第2讲 变量和基本数据类型》</p>
            </div>
            <span className="text-accent">→</span>
          </Link>
        </section>

        {current.length > 0 && (
          <section className="mt-12">
            {current.length === 1 ? (
              <ReadyLectureLink lecture={current[0]!} featured />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {current.map((lecture) => (
                  <ReadyLectureLink key={lecture.id} lecture={lecture} featured />
                ))}
              </div>
            )}
          </section>
        )}

        <p className="mt-8 text-2xl font-semibold text-[#1B4F72]">课程结束，编程才刚刚开始</p>

        {earlierReady.length > 0 && (
          <section className="mt-8">
            <p className="text-sm font-semibold text-text-secondary mb-3">已讲完</p>
            <ol className="space-y-3">
              {groupSharedNumber(earlierReady).map((row) => (
                <li key={row.map((lecture) => lecture.id).join('-')}>
                  {row.length === 1 ? (
                    <ReadyLectureLink lecture={row[0]!} />
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {row.map((lecture) => (
                        <ReadyLectureLink key={lecture.id} lecture={lecture} />
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        {upcoming.length > 0 && (
          <section className="mt-8">
            <p className="text-sm font-semibold text-text-secondary mb-3">后续讲次</p>
            <ol className="space-y-3">
              {groupSharedNumber(upcoming).map((row) => (
                <li key={row.map((lecture) => lecture.id).join('-')}>
                  {row.length === 1 ? (
                    row[0]!.ready ? (
                      <ReadyLectureLink lecture={row[0]!} />
                    ) : (
                      <Link
                        to={lecturePath(row[0]!.id)}
                        className="flex items-baseline gap-4 rounded-2xl border border-dashed border-classroom-border px-6 py-3 text-text-secondary hover:text-text-primary hover:border-accent/30 transition-colors"
                      >
                        <span className="shrink-0">第 {lectureLabel(row[0]!)} 讲</span>
                        <span className="title-stage">{row[0]!.title}</span>
                        <span className="text-sm">{row[0]!.blurb}</span>
                      </Link>
                    )
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {row.map((lecture) => (
                        <ReadyLectureLink key={lecture.id} lecture={lecture} />
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}
      </main>

      <footer className="bg-classroom-stage border-t border-classroom-border px-10 py-4">
        <div className="mx-auto max-w-5xl flex items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">
            本站仅用于理论课授课
            <span className="mx-2 text-classroom-border">·</span>
            {COURSE.university} {COURSE.department}
          </p>
          <HomeTeacherBar />
        </div>
      </footer>
    </div>
  );
}
