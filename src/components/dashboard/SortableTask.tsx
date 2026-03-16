import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SortableTask = ({ task, columnId, index, onEdit, onDelete }: any) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
  } = useSortable({
    id: task._id,
    data: { columnId, index },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="kanban-card flex items-center gap-2"
    >
      {/* DRAG HANDLE ONLY */}
      <span
        {...listeners}
        {...attributes}
        className="cursor-grab text-muted-foreground"
      >
        ☰
      </span>

      {/* TITLE */}
      {editing ? (
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => {
            onEdit(task, title);
            setEditing(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onEdit(task, title);
              setEditing(false);
            }
            if (e.key === "Escape") {
              setEditing(false);
              setTitle(task.title);
            }
          }}
          className="flex-1 text-sm border rounded px-1"
        />
      ) : (
        <span
          onClick={() => setEditing(true)}
          className="flex-1 text-sm cursor-text"
        >
          {task.title}
        </span>
      )}

      <button onClick={() => onDelete(task)}>🗑️</button>
    </div>
  );
};

export default SortableTask;
    