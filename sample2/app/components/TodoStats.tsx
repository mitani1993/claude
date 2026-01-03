import { Todo } from '@/lib/types';

interface TodoStatsProps {
  todos: Todo[];
}

export default function TodoStats({ todos }: TodoStatsProps) {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const active = total - completed;

  return (
    <div className="flex gap-4 text-sm text-gray-600 mb-4">
      <span>
        合計: <span className="font-semibold">{total}</span>
      </span>
      <span>
        未完了: <span className="font-semibold">{active}</span>
      </span>
      <span>
        完了: <span className="font-semibold">{completed}</span>
      </span>
    </div>
  );
}
