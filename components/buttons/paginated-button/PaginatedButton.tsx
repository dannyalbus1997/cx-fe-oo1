import { PAGINATION } from "@shared/utils";
import { BoxLayout } from "../../layouts";
import { Button } from "../custom-button";
import { PaginatedButtonPropsI } from "./PaginatedButton.interface";
import { paginatedButtonStyles } from "./PaginatedButton.styles";
import { usePaginatedButton } from "./usePaginatedButton";

export const PaginatedButton = (props: PaginatedButtonPropsI) => {
  const { page = PAGINATION?.CURRENT_PAGE } = props;
  const { handlePageChange } = usePaginatedButton(props);
  return (
    <BoxLayout customStyles={paginatedButtonStyles?.loadMoreBtnContainer}>
      <Button variant="contained" data-id={page} onClick={handlePageChange}>
        Load More
      </Button>
    </BoxLayout>
  );
};

export default PaginatedButton;
