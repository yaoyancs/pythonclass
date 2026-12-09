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

function HomeworkLink({ lecture }: { lecture: LectureMeta }) {
  if (!lecture.homework) return null;
  return (
    <Link
      to={lectureHomeworkPath(lecture.id)}
      className="shrink-0 text-base font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
    >
      {lecture.homeworkLinkLabel ?? '本讲作业'}
    </Link>
  );
}

function FeaturedLecture({ lecture }: { lecture: LectureMeta }) {
  return (
    <div className="rounded-3xl border border-classroom-border bg-classroom-stage px-8 py-7 shadow-card sm:px-10">
      <Link to={lecturePath(lecture.id)} className="group flex items-center gap-6">
        <div className="min-w-0 flex-1">
          <p className="mb-2 text-sm font-semibold tracking-[0.18em] text-accent">当前讲次</p>
          <p className="title-stage text-3xl text-text-primary transition-colors group-hover:text-accent sm:text-4xl">
            第 {lectureLabel(lecture)} 讲　{lecture.title}
          </p>
        </div>
        <span className="shrink-0 text-2xl text-accent">→</span>
      </Link>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-3xl text-lg font-medium leading-relaxed text-text-secondary">{lecture.blurb}</p>
        <HomeworkLink lecture={lecture} />
      </div>
    </div>
  );
}

function ArchiveLecture({ lecture }: { lecture: LectureMeta }) {
  return (
    <div className="px-6 py-4 sm:px-8">
      <Link to={lecturePath(lecture.id)} className="group block">
        <p className="title-stage text-xl text-text-primary transition-colors group-hover:text-accent">
          第 {lectureLabel(lecture)} 讲　{lecture.title}
        </p>
        <p className="mt-1 text-base font-medium leading-snug text-text-secondary">{lecture.blurb}</p>
      </Link>
      {lecture.homework && (
        <div className="mt-2">
          <HomeworkLink lecture={lecture} />
        </div>
      )}
    </div>
  );
}

const TOPICS = [
  { to: '/lesson/branch-contest', title: '多分支条件控制', note: '节选自第3讲' },
  { to: '/lesson/string-slicing', title: '字符串切片', note: '节选自第2讲' },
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

  return (
    <div className="min-h-full classroom-grid">
      <header className="bg-classroom-stage border-b border-classroom-border">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-4 sm:px-10 sm:py-5">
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

      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-10 sm:py-10">
        <div className="flex items-center gap-5">
          <img src="/python-logo.svg" alt="" className="h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20" />
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-[0.22em] text-accent">{COURSE.role}</p>
            <h1 className="title-stage mt-1 text-4xl text-text-primary">{COURSE.title}</h1>
            <p className="mt-2 text-base font-medium text-text-secondary sm:text-lg">
              {CURRENT_OFFERING.term}
              <span className="mx-2 text-classroom-border">·</span>
              共 {COURSE.totalLectures} 讲
              <span className="mx-2 text-classroom-border">·</span>
              {COURSE.practiceNote.split(/(PTA)/).map((part, index) =>
                part === 'PTA' ? (
                  <a
                    key={index}
                    href="https://pintia.cn/home"
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    PTA
                  </a>
                ) : (
                  part
                ),
              )}
              <span className="mx-2 text-classroom-border">·</span>
              <Link to="/outline" className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
                教学日历
              </Link>
            </p>
          </div>
        </div>

        {current.length > 0 && (
          <section className="mt-8">
            {current.length === 1 ? (
              <FeaturedLecture lecture={current[0]!} />
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {current.map((lecture) => (
                  <FeaturedLecture key={lecture.id} lecture={lecture} />
                ))}
              </div>
            )}
          </section>
        )}

        <p className="title-kai mt-5 border-l-4 border-[#1B4F72] bg-[#E7F0F7] px-6 py-4 text-2xl leading-snug text-[#1B4F72] sm:text-3xl">
          课程结束，编程才刚刚开始
        </p>

        {earlierReady.length > 0 && (
          <section className="mt-8">
            <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-text-secondary">已讲完</p>
            <ol className="divide-y divide-classroom-border overflow-hidden rounded-3xl border border-classroom-border bg-classroom-stage shadow-card">
              {groupSharedNumber(earlierReady).map((row) => (
                <li key={row.map((lecture) => lecture.id).join('-')}>
                  {row.length === 1 ? (
                    <ArchiveLecture lecture={row[0]!} />
                  ) : (
                    <div className="grid grid-cols-1 divide-y divide-classroom-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                      {row.map((lecture) => (
                        <ArchiveLecture key={lecture.id} lecture={lecture} />
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-8">
          <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-text-secondary">专题</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <Link
                key={topic.to}
                to={topic.to}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-classroom-border bg-classroom-stage px-5 py-4 transition-colors hover:border-accent"
              >
                <span>
                  <span className="title-stage block text-xl text-text-primary group-hover:text-accent">{topic.title}</span>
                  <span className="mt-1 block text-sm text-text-secondary">{topic.note}</span>
                </span>
                <span className="text-accent">→</span>
              </Link>
            ))}
          </div>
        </section>

        {upcoming.length > 0 && (
          <section className="mt-8">
            <p className="mb-3 text-sm font-semibold tracking-[0.14em] text-text-secondary">后续讲次</p>
            <ol className="divide-y divide-classroom-border overflow-hidden rounded-3xl border border-dashed border-classroom-border bg-classroom-stage">
              {groupSharedNumber(upcoming).map((row) => (
                <li key={row.map((lecture) => lecture.id).join('-')}>
                  {row.length === 1 ? (
                    row[0]!.ready ? (
                      <ArchiveLecture lecture={row[0]!} />
                    ) : (
                      <Link
                        to={lecturePath(row[0]!.id)}
                        className="block px-6 py-4 text-text-secondary transition-colors hover:text-text-primary sm:px-8"
                      >
                        <span className="title-stage text-xl">第 {lectureLabel(row[0]!)} 讲　{row[0]!.title}</span>
                        <span className="mt-1 block text-base">{row[0]!.blurb}</span>
                      </Link>
                    )
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                      {row.map((lecture) =>
                        lecture.ready ? (
                          <ArchiveLecture key={lecture.id} lecture={lecture} />
                        ) : (
                          <Link key={lecture.id} to={lecturePath(lecture.id)} className="block px-6 py-4 text-text-secondary sm:px-8">
                            <span className="title-stage text-xl">第 {lectureLabel(lecture)} 讲　{lecture.title}</span>
                          </Link>
                        ),
                      )}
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
