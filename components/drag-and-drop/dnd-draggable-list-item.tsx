"use client";
import React, { JSX } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { Box } from "@mui/material";

interface DnDDraggableListItemProps {
  children: React.ReactNode;
  getItemStyle: (isDragging: boolean) => React.CSSProperties;
  draggableId: string;
  index: number;
}

export default function DnDDraggableListItem({
  children,
  getItemStyle,
  draggableId,
}: DnDDraggableListItemProps): JSX.Element {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useSortable({
      id: draggableId,
    });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    touchAction: "none",
    ...getItemStyle(isDragging),
  };

  // Create a clone of children and only apply drag listeners to the drag handle
  const modifiedChildren = React.Children.map(children, (child) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child as React.ReactElement<any>, {
        ...(typeof child.props === "object" ? child.props : {}),
        children: React.Children.map(
          (child as React.ReactElement<any>).props
            .children as React.ReactNode[],
          (innerChild: React.ReactNode) => {
            if (
              React.isValidElement(innerChild) &&
              typeof innerChild.props === "object" &&
              innerChild.props &&
              "size" in innerChild.props &&
              (innerChild.props as { size?: { md?: number } }).size?.md === 0.5 // Identifying the drag handle column
            ) {
              return React.cloneElement(innerChild, {
                ...(typeof innerChild.props === "object"
                  ? innerChild.props
                  : {}),
                ...listeners,
                ...attributes,
              });
            }
            return innerChild;
          },
        ),
      });
    }
    return child;
  });

  return (
    <Box
      ref={setNodeRef}
      sx={{
        ...style,
        "& input": {
          pointerEvents: "auto",
        },
        "& button": {
          pointerEvents: "auto",
        },
      }}
    >
      {modifiedChildren}
    </Box>
  );
}
