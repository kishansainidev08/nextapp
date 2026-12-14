"use client";

import { useEffect, useState, type FormEvent } from "react";

type Task = {
  id: number;
  title: string;
  category: string;
  done: boolean;
};

type Filter = "all" | "open" | "done";

const starterTasks: Task[] = [
  { id: 1, title: "Review the project brief", category: "FOCUS", done: true },
  { id: 2, title: "Send the updated timeline", category: "WORK", done: false },
  { id: 3, title: "Take a proper lunch break", category: "PERSONAL", done: false },
  { id: 4, title: "Tidy up the workspace", category: "HOME", done: false },
];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All tasks" },
  { id: "open", label: "To do" },
  { id: "done", label: "Completed" },
];

export default function Home() {
  const [tasks, setTasks] = useState(starterTasks);
  const [filter, setFilter] = useState<Filter>("all");
  const [newTask, setNewTask] = useState("");
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedTasks = window.localStorage.getItem("daymark-tasks");
      if (savedTasks) {
        try {
          setTasks(JSON.parse(savedTasks) as Task[]);
        } catch {
          window.localStorage.removeItem("daymark-tasks");
        }
      }
      setToday(
        new Intl.DateTimeFormat("en", {
          weekday: "long",
          month: "long",
          day: "numeric",
        }).format(new Date()),
      );
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (ready) {
      window.localStorage.setItem("daymark-tasks", JSON.stringify(tasks));
    }
  }, [ready, tasks]);

  const completeCount = tasks.filter((task) => task.done).length;
  const visibleTasks = tasks.filter((task) => {
    if (filter === "open") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setTasks((current) => [
      ...current,
      { id: Date.now(), title, category: "NEW", done: false },
    ]);
    setNewTask("");
  }

  function toggleTask(id: number) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function deleteTask(id: number) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#today" aria-label="Daymark home">
          <span className="brand-mark" aria-hidden="true">d.</span>
          <span>daymark</span>
        </a>

        <div className="sidebar-caption">YOUR SPACE</div>
        <nav className="filter-nav" aria-label="Task filters">
          {filters.map((item) => (
            <button
              className={`nav-item ${filter === item.id ? "active" : ""}`}
              key={item.id}
              onClick={() => setFilter(item.id)}
              type="button"
            >
              <span className={`nav-dot ${item.id}`} aria-hidden="true" />
              {item.label}
              <span className="nav-count">
                {item.id === "all"
                  ? tasks.length
                  : item.id === "open"
                    ? tasks.length - completeCount
                    : completeCount}
              </span>
            </button>
          ))}
        </nav>

        <div className="sidebar-note">
          <span className="note-spark" aria-hidden="true">✳</span>
          <p>A little progress<br />is still progress.</p>
          <span className="note-byline">A NOTE TO YOURSELF</span>
        </div>
        <div className="sidebar-footer"><span className="status-dot" /> YOUR DAY, YOUR PACE</div>
      </aside>

      <section className="workspace" id="today">
        <header className="topbar">
          <span className="breadcrumb">MY SPACE <span>/</span> TODAY</span>
          <span className="date-label">{today || "YOUR DAILY PLAN"}</span>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">A FRESH PAGE</p>
              <h1>Make today<br className="mobile-break" /> <em>count.</em></h1>
              <p className="welcome-copy">A clear mind starts with one small next step.</p>
            </div>
            <div className="progress-block" aria-label={`${completeCount} of ${tasks.length} tasks complete`}>
              <div className="progress-ring" style={{ "--progress": `${tasks.length ? (completeCount / tasks.length) * 100 : 0}%` } as React.CSSProperties}>
                <span>{tasks.length ? Math.round((completeCount / tasks.length) * 100) : 0}<small>%</small></span>
              </div>
              <span className="progress-label">DAY IN MOTION</span>
            </div>
          </section>

          <section className="task-section" aria-labelledby="tasks-heading">
            <div className="section-heading">
              <div>
                <span className="eyebrow">YOUR SHORTLIST</span>
                <h2 id="tasks-heading">{filter === "done" ? "Wrapped up" : filter === "open" ? "Still to do" : "The day ahead"}</h2>
              </div>
              <span className="task-total">{visibleTasks.length} {visibleTasks.length === 1 ? "TASK" : "TASKS"}</span>
            </div>

            <form className="add-task-form" onSubmit={addTask}>
              <span className="add-mark" aria-hidden="true">+</span>
              <input
                aria-label="New task"
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="Add a task to your day..."
                value={newTask}
              />
              <button type="submit" disabled={!newTask.trim()}>Add task <span aria-hidden="true">↗</span></button>
            </form>

            <div className="task-list">
              {visibleTasks.map((task, index) => (
                <article className={`task-row ${task.done ? "is-done" : ""}`} key={task.id}>
                  <button
                    aria-label={task.done ? `Mark ${task.title} as not done` : `Complete ${task.title}`}
                    aria-pressed={task.done}
                    className="check-button"
                    onClick={() => toggleTask(task.id)}
                    type="button"
                  >
                    {task.done && <span aria-hidden="true">✓</span>}
                  </button>
                  <span className="task-index">0{index + 1}</span>
                  <span className="task-title">{task.title}</span>
                  <span className={`task-category category-${task.category.toLowerCase()}`}>{task.category}</span>
                  <button
                    aria-label={`Delete ${task.title}`}
                    className="delete-button"
                    onClick={() => deleteTask(task.id)}
                    type="button"
                  >
                    ×
                  </button>
                </article>
              ))}
              {visibleTasks.length === 0 && (
                <div className="empty-state">
                  <span aria-hidden="true">✳</span>
                  <p>{filter === "done" ? "Nothing checked off just yet." : "You’re all caught up. Enjoy the breathing room."}</p>
                </div>
              )}
            </div>
            <p className="list-footnote">CHECK THINGS OFF AS YOU GO <span>·</span> YOU’VE GOT THIS</p>
          </section>

          <footer className="page-footer">
            <span>MAKE SPACE FOR WHAT MATTERS.</span>
            <span className="footer-sun" aria-hidden="true">☼</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
