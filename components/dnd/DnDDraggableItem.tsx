"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export interface DnDDraggableItemProps {
  children: any;
  draggableId: string;
  getItemStyle?: (isDragging: boolean) => any;
}

const DnDDraggableItem = ({
  children,
  draggableId,
  getItemStyle,
}: DnDDraggableItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: draggableId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: "grab",
    ...getItemStyle?.(isDragging),
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
};

export { DnDDraggableItem };
export default DnDDraggableItem;
