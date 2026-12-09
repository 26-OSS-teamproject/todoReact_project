import useHolidays from "./hooks/useHolidays";
import TaskCalendar, { CATEGORY_COLORS } from "./components/TaskCalendar";
import { useState, useRef, useEffect } from "react";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import Todo from "./components/Todo";
import SearchBar from "./components/SearchBar";
import HolidayList from "./components/HolidayList";
import SemesterProgress from "./components/SemesterProgress";

const API_URL = "https://6b12a9b0346a7b14ea7549cd.mockapi.io/studyPlanner";
const PAGE_SIZE = 10;
const SEMESTER = { start: "2026-09-01", end: "2026-12-20" };

function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

const FILTER_MAP = {
  전체: () => true,
  "진행 중": (task) => !task.completed,
  완료: (task) => task.completed,
};

const FILTER_NAMES = Object.keys(FILTER_MAP);
const CATEGORY_NAMES = ["All", "시험", "퀴즈", "과제", "팀플", "발표", "기타"];

function App(props) {
  const { holidays } = useHolidays();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("전체");
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortByDeadline, setSortByDeadline] = useState(false);
  const [page, setPage] = useState(1);
  const [focusedId, setFocusedId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  // GET : 할 일 데이터 가져오기
  async function loadTasks() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      alert("할 일 데이터를 가져오는데 실패했습니다.");
      console.log(error);
    }
  }

  // 처음 화면이 열릴 때 데이터 불러오기
  useEffect(() => {
    loadTasks();
  }, []);

  // POST : 할 일 추가
  async function addTask(taskData) {
    try {
      const newTask = {
        ...taskData,
        completed: false,
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTask),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      await loadTasks();
    } catch (error) {
      alert("할 일 추가에 실패했습니다.");
      console.log(error);
    }
  }

  // PUT : 할 일 수정
  async function editTask(id, taskData) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      await loadTasks();
    } catch (error) {
      alert("할 일 수정에 실패했습니다.");
      console.log(error);
    }
  }

  // DELETE : 할 일 삭제
  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      await loadTasks();
    } catch (error) {
      alert("할 일 삭제에 실패했습니다.");
      console.log(error);
    }
  }

  // PUT : 완료 상태 변경
  async function toggleTaskCompleted(id) {
    try {
      const task = tasks.find((task) => task.id === id);

      if (!task) return;

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...task,
          completed: !task.completed,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      await loadTasks();
    } catch (error) {
      alert("완료 상태 변경에 실패했습니다.");
      console.log(error);
    }
  }

  const keyword = searchQuery.trim().toLowerCase();

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const visibleTasks = tasks
    .filter(FILTER_MAP[filter])
    .filter((task) => task.name.toLowerCase().includes(keyword))
    .filter((task) => category === "All" || task.category === category)
    .sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (!sortByDeadline) return 0;
      if (!a.date) return 1;
      if (!b.date) return -1;

      const aPast = a.date < today;
      const bPast = b.date < today;
      if (aPast !== bPast) return aPast ? 1 : -1;

      return aPast
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date);
    });

  const totalPages = Math.max(1, Math.ceil(visibleTasks.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagedTasks = visibleTasks.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const taskList = pagedTasks.map((task) => (
    <Todo
      id={task.id}
      name={task.name}
      completed={task.completed}
      key={task.id}
      date={task.date}
      category={task.category}
      toggleTaskCompleted={toggleTaskCompleted}
      deleteTask={deleteTask}
      editTask={editTask}
      highlighted={task.id === focusedId}
    />
  ));

  useEffect(() => {
    setPage(1);
  }, [filter, searchQuery, category, sortByDeadline]);

  function focusTask(id) {
    const index = visibleTasks.findIndex((task) => task.id === id);
    if (index === -1) return;
    setPage(Math.floor(index / PAGE_SIZE) + 1);
    setFocusedId(id);
  }

  useEffect(() => {
    if (!focusedId) return;
    const target = document.getElementById(focusedId);
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
    target?.focus({ preventScroll: true });
    const timer = setTimeout(() => setFocusedId(null), 2000);
    return () => clearTimeout(timer);
  }, [focusedId, currentPage]);

  const filterList = FILTER_NAMES.map((name) => (
    <FilterButton
      key={name}
      name={name}
      isPressed={name === filter}
      setFilter={setFilter}
    />
  ));

  const tasksNoun = taskList.length !== 1 ? "tasks" : "task";
  const headingText = `총 ${visibleTasks.length}개의 일정`;

  const listHeadingRef = useRef(null);
  const prevTaskLength = usePrevious(tasks.length);

  useEffect(() => {
    if (tasks.length < prevTaskLength) {
      listHeadingRef.current.focus();
    }
  }, [tasks.length, prevTaskLength]);

  return (
    <div className="todoapp stack-large">
      <h1>Why not Today?</h1>
      <div className="info-row">
        <HolidayList semesterEnd={SEMESTER.end} />
        <SemesterProgress
          semesterStart={SEMESTER.start}
          semesterEnd={SEMESTER.end}
        />
      </div>
      <div className="action-bar">
        <button
          type="button"
          className={`icon-btn ${showForm ? "active" : ""}`}
          aria-label={showForm ? "일정 추가 닫기" : "일정 추가"}
          aria-expanded={showForm}
          onClick={() => setShowForm(!showForm)}
        >
          <svg
            className="icon-plus"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <button
          type="button"
          className={`icon-btn ${showCalendar ? "active" : ""}`}
          aria-label={showCalendar ? "달력 닫기" : "달력 보기"}
          aria-expanded={showCalendar}
          onClick={() => setShowCalendar(!showCalendar)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
        </button>
      </div>

      {showForm && <Form addTask={addTask} onDone={() => setShowForm(false)} />}

      {showCalendar && (
        <TaskCalendar
          tasks={visibleTasks}
          holidays={holidays}
          onSelectTask={focusTask}
        />
      )}
      <SearchBar query={searchQuery} onSearch={setSearchQuery} />
      <div className="filters btn-group stack-exception">{filterList}</div>
      <div className="filters btn-group stack-exception">
        <button
          type="button"
          className="btn toggle-btn"
          aria-pressed={sortByDeadline}
          onClick={() => setSortByDeadline(!sortByDeadline)}
        >
          D-day
        </button>

        {CATEGORY_NAMES.filter((name) => name !== "All").map((name) => (
          <button
            type="button"
            className="btn toggle-btn"
            key={name}
            aria-pressed={category === name}
            style={
              category === name
                ? {
                    backgroundColor: CATEGORY_COLORS[name],
                    borderColor: CATEGORY_COLORS[name],
                    color: "white",
                  }
                : undefined
            }
            onClick={() => setCategory(category === name ? "All" : name)}
          >
            {name}
          </button>
        ))}
      </div>
      <h2 id="list-heading" tabIndex="-1" ref={listHeadingRef}>
        {headingText}
      </h2>
      <ul
        aria-labelledby="list-heading"
        className="todo-list stack-large stack-exception"
        role="list"
      >
        {taskList}
      </ul>
      {totalPages > 1 && (
        <nav className="pagination" aria-label="할 일 페이지">
          <button
            type="button"
            className="btn"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            이전
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              type="button"
              className="btn"
              key={n}
              aria-current={n === currentPage ? "page" : undefined}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            className="btn"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            다음
          </button>
        </nav>
      )}
    </div>
  );
}

export default App;
