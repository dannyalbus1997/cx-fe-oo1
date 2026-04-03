"use client";

import { DndContext, DndContextProps } from "@dnd-kit/core";

export interface DnDContextWrapperProps extends Omit<
  DndContextProps,
  "children"
> {
  children: any;
}

const DnDContextWrapper = ({
  children,
  ...dndProps
}: DnDContextWrapperProps) => {
  return <DndContext {...dndProps}>{children}</DndContext>;
};

export { DnDContextWrapper };
export default DnDContextWrapper;
