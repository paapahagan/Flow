import { useState } from "react";
import Header from "./components/Header";
import TaskCard from "./components/TaskCard";
import type { Task } from "./types";
import AddTaskForm from "./components/AddTaskForm";

const initialTasks: Task[] = [
  { id: "1", title: "Finish project report", priority: "high" },
  { id: "2", title: "Prepare presentation slides", priority: "medium" },
  { id: "3", title: "Schedule team meeting", priority: "low" },
  { id: "4", title: "Review code changes", priority: "high" },
  { id: "5", title: "Update project documentation", priority: "medium" },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTask(title: string) {
    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), title, priority: "medium" },
    ]);
  }
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <Header title="TaskFlow" taskCount={tasks.length} />
      <AddTaskForm onAdd={addTask} />
      <ul className="mx-auto max-w-md space-y-3 p-6">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </ul>
    </main>
  );
}
