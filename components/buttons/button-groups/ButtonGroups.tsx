import { Button, ButtonGroup } from "@mui/material";
import { buttonGroupsStyles } from "./ButtonGroups.styles";
import { useCallback } from "react";

const buttons = ["Txt", "Img", "Vid", "Aud"];

export const ButtonGroups = (props: any) => {
  const {
    variant = "outlined",
    ariaLabel = "Media type selection",
    selected = "",
    setSelected = undefined,
    buttonsData = buttons,
  } = props;

  const setSelectedHandler = useCallback(
    (type: string) => () => setSelected?.(type),
    [setSelected],
  );

  return (
    <ButtonGroup
      variant={variant}
      aria-label={ariaLabel}
      sx={buttonGroupsStyles.buttonGroup}
    >
      {buttonsData.map((type: any) => (
        <Button
          key={type}
          onClick={setSelectedHandler(type)}
          sx={buttonGroupsStyles.button({ selected, type })}
        >
          {type}
        </Button>
      ))}
    </ButtonGroup>
  );
};

export default ButtonGroups;
