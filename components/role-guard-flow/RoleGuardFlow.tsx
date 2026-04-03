import { ApiErrorState } from "../api-error-state";

export const RoleGuardFlow = (props: any) => {
  const { componentsMap = [], userRole } = props;

  const Component = componentsMap?.[userRole];

  if (Component) return <Component />;

  return (
    <ApiErrorState
      message="You are not authorized to access this page"
      messageVisibility
    />
  );
};

export default RoleGuardFlow;
