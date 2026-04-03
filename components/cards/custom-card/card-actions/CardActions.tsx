export const CardActions = (props: any) => {
  const { children, customStyles = {}, disableSpacing = false } = props;

  return (
    <CardActions sx={customStyles} disableSpacing={disableSpacing}>
      {children}
    </CardActions>
  );
};

export default CardActions;
