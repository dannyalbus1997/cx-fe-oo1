import { useCallback, useState } from "react";
import {
  DropdownButtonCloseMenuI,
  DropdownButtonPropsI,
} from "./dropdown-button.interface";

export const useDropdownButton = (props: DropdownButtonPropsI) => {
  const { dropdownOptions, onMenuItemClick } = props;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open: boolean = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event?.stopPropagation();
    setAnchorEl(event?.currentTarget);
  };

  const handleClose: DropdownButtonCloseMenuI = (event: any) => {
    event?.stopPropagation();
    setAnchorEl(null);
  };

  const handleMenuItemClick = useCallback(
    (event: React.MouseEvent<HTMLLIElement>) => {
      const id = event?.currentTarget?.dataset?.id;
      const option = dropdownOptions.find(
        (opt) => String(opt._id ?? opt.id) === id,
      );
      if (!option) return;
      event.stopPropagation();

      if (onMenuItemClick) {
        onMenuItemClick(event);
        handleClose(event);
        return;
      }

      option?.handleClick?.(handleClose) ?? handleClose(event);
    },
    [dropdownOptions, handleClose, onMenuItemClick],
  );

  return {
    anchorEl,
    open,
    handleClick,
    handleClose,
    handleMenuItemClick,
  };
};
