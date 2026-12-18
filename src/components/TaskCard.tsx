import type { Task } from "../types";

const priorityColors: Record<Task["priority"], string> = {
  high: "text-red-600",
  medium: "text-amber-600",
  low: "text-green-600",
};

type TaskCardProps = {
  task: Task;
  onDelete: (id: string) => void;
};

export default function TaskCard({ task, onDelete }: TaskCardProps) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-lg bg-white p-4 shadow-sm">
      <div>
        <h2 className="font-medium text-slate-900">{task.title}</h2>
        <p className={`text-sm ${priorityColors[task.priority]}`}>
          Priority: {task.priority}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.title}`}
        className="rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
      >
        Delete
      </button>
    </li>
  );
}
