import { useEffect, useState } from "react";
import axios from "axios";

import {
  DndContext,
  closestCenter,
  DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import SortableTask from "./SortableTask";

const API = "http://localhost:5000/api/kanban";

const KanbanBoard = () => {
  const [columns, setColumns] = useState<any>({
    todo: [],
    progress: [],
    completed: [],
  });

  const [addingColumn, setAddingColumn] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");

  /* ---------- FETCH BOARD ---------- */
  useEffect(() => {
    axios.get(API).then(res => setColumns(res.data));
  }, []);

  /* ---------- DRAG & DROP ---------- */
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const { columnId: toColumn, index: toIndex } = over.data.current;

    const newColumns = structuredClone(columns);
    let movedTask: any;

    for (const col in newColumns) {
      const idx = newColumns[col].findIndex((t: any) => t._id === taskId);
      if (idx !== -1) {
        movedTask = newColumns[col][idx];
        newColumns[col].splice(idx, 1);
        break;
      }
    }

    movedTask.columnId = toColumn;
    newColumns[toColumn].splice(toIndex, 0, movedTask);

    setColumns(newColumns);

    await axios.put(`${API}/move`, {
      taskId,
      toColumn,
      toPosition: toIndex,
    });
  };

  /* ---------- EDIT ---------- */
  const handleEditTask = async (task: any, title: string) => {
    const res = await axios.put(`${API}/${task._id}`, { title });

    setColumns((prev: any) => {
      const copy = structuredClone(prev);
      const idx = copy[task.columnId].findIndex(
        (t: any) => t._id === task._id
      );
      copy[task.columnId][idx] = res.data;
      return copy;
    });
  };

  /* ---------- DELETE ---------- */
  const handleDeleteTask = async (task: any) => {
    if (!confirm("Delete this task?")) return;

    await axios.delete(`${API}/${task._id}`);

    setColumns((prev: any) => {
      const copy = structuredClone(prev);
      copy[task.columnId] = copy[task.columnId].filter(
        (t: any) => t._id !== task._id
      );
      return copy;
    });
  };

  /* ---------- ADD ---------- */
  const handleAddSubmit = async (columnId: string) => {
    if (!newTitle.trim()) return;

    const res = await axios.post(API, {
      title: newTitle,
      category: "General",
      categoryColor: "bg-blush",
      icon: "Heart",
      columnId,
    });

    setColumns((prev: any) => ({
      ...prev,
      [columnId]: [...prev[columnId], res.data],
    }));

    setNewTitle("");
    setAddingColumn(null);
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-3 gap-4">
        {Object.entries(columns).map(([columnId, tasks]: any) => (
          <div key={columnId} className="space-y-2">
            <div className="flex justify-between items-center">
              <h3 className="capitalize font-medium">{columnId}</h3>

              {addingColumn === columnId ? (
                <input
                  autoFocus
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddSubmit(columnId);
                    if (e.key === "Escape") {
                      setAddingColumn(null);
                      setNewTitle("");
                    }
                  }}
                  className="text-sm px-2 py-1 border rounded w-32"
                  placeholder="Type & Enter"
                />
              ) : (
                <button
                  onClick={() => setAddingColumn(columnId)}
                  className="text-xs text-muted-foreground"
                >
                  + Add
                </button>
              )}
            </div>

            <SortableContext
              items={tasks.map((t: any) => t._id)}
              strategy={verticalListSortingStrategy}
            >
              {tasks.map((task: any, index: number) => (
                <SortableTask
                  key={task._id}
                  task={task}
                  columnId={columnId}
                  index={index}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </SortableContext>
          </div>
        ))}
      </div>
    </DndContext>
  );
};

export default KanbanBoard;
