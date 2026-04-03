import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import type * as Yup from "yup";

interface IUseFormLibProps {
  defaultValues?: Record<string, any>;
  validationSchema?: Yup.ObjectSchema<any>;
}

export const useFormLib = (props: IUseFormLibProps) => {
  const { defaultValues = {}, validationSchema } = props;

  const methods = useForm({
    defaultValues,
    ...(validationSchema
      ? {
          resolver: yupResolver(validationSchema),
        }
      : {}),
  });

  const {
    register,
    unregister,
    formState,
    watch,
    subscribe,
    handleSubmit,
    reset,
    resetField,
    setError,
    clearErrors,
    setValue,
    setFocus,
    getValues,
    getFieldState,
    trigger,
    control,
  } = methods;

  return {
    register,
    unregister,
    formState,
    watch,
    subscribe,
    handleSubmit,
    reset,
    resetField,
    setError,
    clearErrors,
    setValue,
    setFocus,
    getValues,
    getFieldState,
    trigger,
    control,
    methods,
  };
};
