import { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskCard from "./components/TaskCard";
import type { Task } from "./types";
import AddTaskForm from "./components/AddTaskForm";

const initialTasks: Task[] = [
  // { id: "1", title: "Finish project report", priority: "high" },
  // { id: "2", title: "Prepare presentation slides", priority: "medium" },
  // { id: "3", title: "Schedule team meeting", priority: "low" },
  // { id: "4", title: "Review code changes", priority: "high" },
  // { id: "5", title: "Update project documentation", priority: "medium" },
];

function loadTasks(): Task[] {
  try {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : initialTasks;
  } catch {
    return initialTasks;
  }
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title: string, priority: Task["priority"]) {
    setTasks([...tasks, { id: crypto.randomUUID(), title, priority }]);
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <Header title="TaskFlow" taskCount={tasks.length} />
      <AddTaskForm onAdd={addTask} />
      {tasks.length === 0 ? (
        <p className="mx-auto max-w-md p-6 text-center text-slate-500">
          No tasks available. Add a new task to get started!
        </p>
      ) : (
        <ul className="mx-auto max-w-md space-y-3 p-6">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={deleteTask} />
          ))}
        </ul>
      )}
    </main>
  );
}
