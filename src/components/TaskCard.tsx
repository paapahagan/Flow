import type { Task } from "../types";

const priorityColors: Record<Task["priority"], string> = {
  high: "text-red-600",
  medium: "text-amber-600",
  low: "text-green-600",
};

type TaskCardProps = {
  task: Task;
};

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <li className="rounded-lg bg-white p-4 shadow-sm">
      <h2 className="font-medium text-slate-900">{task.title}</h2>
      <p className={`text-sm ${priorityColors[task.priority]}`}>
        {task.priority} priority
      </p>
    </li>
  );
}
