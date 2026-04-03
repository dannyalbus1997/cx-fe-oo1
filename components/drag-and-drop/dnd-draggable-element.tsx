"use client";

import React, { JSX } from "react";
import { useDroppable } from "@dnd-kit/core";
import { Box } from "@mui/material";

interface DnDDraggableElementProps {
  children: React.ReactNode;
  droppableId: string;
  getListStyle?: (isDraggingOver: boolean) => React.CSSProperties;
  isDropDisabled?: boolean;
}

function DnDDraggableElement(props: DnDDraggableElementProps): JSX.Element {
  const { children, droppableId, getListStyle, isDropDisabled } = props;
  const { setNodeRef, isOver } = useDroppable({
    id: droppableId,
    disabled: isDropDisabled || false,
  });

  return (
    <Box ref={setNodeRef} sx={getListStyle?.(isOver)}>
      {children}
    </Box>
  );
}

export default DnDDraggableElement;
