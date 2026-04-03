"use client";

import dynamic from "next/dynamic";
import { verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import {
  useSensor,
  useSensors,
  PointerSensor,
  DragEndEvent,
} from "@dnd-kit/core";
import { DnDDraggableItemProps } from "./DnDDraggableItem";
import { DnDContextWrapperProps } from "./DnDContextWrapper";
import { DnDSortableListProps } from "./DnDSortableList";

const DnDDraggableItem = dynamic(() => import("./DnDDraggableItem"), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

const DnDContextWrapper = dynamic(() => import("./DnDContextWrapper"), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

const DnDSortableList = dynamic(() => import("./DnDSortableList"), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export {
  DnDDraggableItem,
  DnDContextWrapper,
  DnDSortableList,
  verticalListSortingStrategy,
  useSensor,
  useSensors,
  PointerSensor,
  arrayMove,
};
export type {
  DnDDraggableItemProps,
  DnDContextWrapperProps,
  DnDSortableListProps,
  DragEndEvent,
};
