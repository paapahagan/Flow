import { useState } from "react";
import type { Task } from "../types";

type AddTaskFormProps = {
  onAdd: (title: string, priority: Task["priority"]) => void;
};

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("medium");

  return (
    <form
      className="mx-auto flex max-w-md gap-2 px-6 pt-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title.trim(), priority);
        setTitle("");
      }}
    >
      <input
        type="text"
        placeholder="Add a new task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Task title"
        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Task["priority"])}
        aria-label="Task priority"
        className="rounded-lg border border-slate-300 bg-white px-3 py-2"
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button
        type="submit"
        className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
      >
        Add Task
      </button>
    </form>
  );
}
