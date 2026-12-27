import { useState } from 'react';
import {
  ABOUT_BIO,
  CAREER_DIRECTIONS,
  LEARNING_GOALS,
  REFLECTION_SECTIONS,
  RUBRIC_CRITERIA,
  STUDENT_PROFILE,
  TASKS,
} from './data/portfolioSeed';
import type {
  BundledPdfDocument,
  PageView,
  TaskId,
} from './types/portfolio';
import { AboutPage } from './components/AboutPage';
import { FilePreviewModal } from './components/EvidenceModals';
import { HomePage } from './components/HomePage';
import { ReflectionPage } from './components/ReflectionPage';
import { RubricPage } from './components/RubricPage';
import { TaskDetailPage } from './components/TaskDetailPage';
import { TasksHubPage } from './components/TasksHubPage';
import { TopNav } from './components/TopNav';
import { getSafeMailtoHref } from './utils/security';

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('home');
  const [selectedTaskId, setSelectedTaskId] = useState<TaskId>('task-1');
  const [previewDoc, setPreviewDoc] = useState<BundledPdfDocument | null>(null);

  const navigate = (view: PageView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTask = (taskId: TaskId) => {
    setSelectedTaskId(taskId);
    setActiveView('task-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTaskIndex = TASKS.findIndex((t) => t.id === selectedTaskId);
  const currentTask =
    currentTaskIndex >= 0 ? TASKS[currentTaskIndex] : TASKS[0];
  const prevTask = currentTaskIndex > 0 ? TASKS[currentTaskIndex - 1] : null;
  const nextTask =
    currentTaskIndex >= 0 && currentTaskIndex < TASKS.length - 1
      ? TASKS[currentTaskIndex + 1]
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8F7] text-[#14191C]">
      <TopNav activeView={activeView} onNavigate={navigate} />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomePage
            profile={STUDENT_PROFILE}
            tasks={TASKS}
            careerDirections={CAREER_DIRECTIONS}
            onNavigate={navigate}
            onOpenTask={openTask}
            onPreviewPdf={setPreviewDoc}
          />
        )}

        {activeView === 'about' && (
          <AboutPage
            profile={STUDENT_PROFILE}
            bio={ABOUT_BIO}
            learningGoals={LEARNING_GOALS}
            careerDirections={CAREER_DIRECTIONS}
          />
        )}

        {activeView === 'tasks' && (
          <TasksHubPage
            tasks={TASKS}
            onOpenTask={openTask}
            onPreviewPdf={setPreviewDoc}
          />
        )}

        {activeView === 'task-detail' && (
          <TaskDetailPage
            task={currentTask}
            prevTask={prevTask}
            nextTask={nextTask}
            onBack={() => navigate('tasks')}
            onOpenTask={openTask}
            onPreviewPdf={setPreviewDoc}
          />
        )}

        {activeView === 'rubric' && (
          <RubricPage
            criteria={RUBRIC_CRITERIA}
            tasks={TASKS}
            onNavigate={navigate}
            onOpenTask={openTask}
          />
        )}

        {activeView === 'reflection' && (
          <ReflectionPage
            profile={STUDENT_PROFILE}
            sections={REFLECTION_SECTIONS}
          />
        )}
      </main>

      <footer className="border-t border-[#DAE0E2] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-[#505B61] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="space-y-1">
            <p className="font-medium text-[#14191C]">
              {STUDENT_PROFILE.fullName}
              <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
                ·
              </span>
              MSSV{' '}
              <span className="font-mono tabular-nums">
                {STUDENT_PROFILE.studentId}
              </span>
              <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
                ·
              </span>
              {STUDENT_PROFILE.cohort} {STUDENT_PROFILE.major}
            </p>
            <p>
              {STUDENT_PROFILE.courseName} — {STUDENT_PROFILE.semester}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('tasks')}
              className="hover:text-[#14191C] cursor-pointer"
            >
              Dự án
            </button>
            <button
              type="button"
              onClick={() => navigate('rubric')}
              className="hover:text-[#14191C] cursor-pointer"
            >
              Rubric
            </button>
            <button
              type="button"
              onClick={() => navigate('reflection')}
              className="hover:text-[#14191C] cursor-pointer"
            >
              Tổng kết
            </button>
            <a
              href={getSafeMailtoHref(STUDENT_PROFILE.email)}
              className="font-mono hover:text-[#14191C]"
            >
              {STUDENT_PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      <FilePreviewModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}
