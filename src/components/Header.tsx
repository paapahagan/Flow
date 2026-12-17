type HeaderProps = {
  title: string;
  taskCount: number;
};

export default function Header({ title, taskCount }: HeaderProps) {
  return (
    <header className="flex items-baseline justify-between border-b border-slate-200 bg-white px-6 py-4">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="text-sm text-slate-600">
        {taskCount} {taskCount === 1 ? "task" : "tasks"}
      </p>
    </header>
  );
}
