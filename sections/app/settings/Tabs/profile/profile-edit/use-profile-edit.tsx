import { useForm } from "react-hook-form";
import type { ProfileData } from "../profile-data";

interface UseProfileEditProps {
  initialData: ProfileData;
  onSave: (data: ProfileData) => void;
}

export function useProfileEdit({ initialData, onSave }: UseProfileEditProps) {
  const methods = useForm<ProfileData>({
    defaultValues: initialData,
  });

  const { handleSubmit } = methods;

  const onSubmit = (data: ProfileData) => {
    onSave(data);
  };

  return {
    methods,
    handleSubmit,
    onSubmit,
  };
}
