import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { allPermissions, statusOptions } from "./add-user.data";
import { rolesData } from "@root/sections/app/settings/Tabs/admin-role/admin-data.data";
import type AddUserFormData from "./add-user.types";
import { 
  useAddUserMutation, 
  useGetUserByIdQuery, 
  useUpdateUserMutation 
} from "@root/services/users-api";
import toast from "react-hot-toast";
import { paths } from "@root/path";
import { useRouter, useSearchParams } from "next/navigation";
import { SettingTabEnum } from "@root/enums/setting-tab.enums";

const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .trim()
    .min(2, "First Name must be at least 2 characters")
    .max(50, "First Name must not exceed 50 characters"),
  lastName: Yup.string()
    .trim()
    .min(2, "Last Name must be at least 2 characters")
    .max(50, "Last Name must not exceed 50 characters"),
  email: Yup.string()
    .required("Email is required")
    .email("Please enter a valid email address")
    .trim(),
  phoneNumber: Yup.string()
    .trim()
    .matches(/^[0-9-]*$/, "Phone number can only contain numbers and hyphens"),
  countryCode: Yup.string(),
  role: Yup.object().nullable(),
});

interface UseAddUserProps {
  mode?: "add" | "edit" | "view";
  userId?: string;
}

export const useAddUser = (props?: UseAddUserProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  
  // Get mode and userId from props or URL search params
  const mode = props?.mode || (searchParams?.get("mode") as "add" | "edit" | "view") || "add";
  const userId = props?.userId || searchParams?.get("userId") || undefined;
  
  const [addUser, { isLoading: isAdding }] = useAddUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  
  // Fetch user data if in edit or view mode
  const { data: userData, isLoading: isLoadingUser } = useGetUserByIdQuery(
    userId || "",
    { skip: !userId || mode === "add" }
  );

  const methods = useForm<AddUserFormData>({
    resolver: yupResolver(validationSchema) as any,
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      countryCode: "+44",
      role: null,
      status: statusOptions[0], // Default to "Active" object
    },
    mode: "onChange",
  });

  const { handleSubmit, watch, setValue, reset } = methods;
  const countryCode = watch("countryCode");
  const isLoading = isAdding || isUpdating || isLoadingUser;

  // Helper function to extract role ID from various formats
  const getRoleId = (role: any): string => {
    if (!role) return "";
    if (typeof role === "string") return role;
    if (typeof role === "number") return String(role);
    if (role.id) return String(role.id);
    if (role._id) return String(role._id);
    return "";
  };

  // Helper function to get status value (handles both string and object formats)
  const getStatusValue = (status: any): boolean => {
    if (!status) return true; // default to active
    if (typeof status === "string") {
      return status === "active";
    }
    if (status._id) {
      return status._id === "active";
    }
    return true; // default to active
  };

  // Populate form when user data is loaded
  useEffect(() => {
    const user = userData;
    if (user && (mode === "edit" || mode === "view")) {
      // Parse phone number to extract country code and number
      let phoneNumber = "";
      let countryCodeValue = "+44";
      
      if (user.phoneNumber) {
        // Try to extract country code (assuming format like +44XXXXXXXXXX)
        const phoneMatch = user.phoneNumber.match(/^(\+\d{1,3})(.+)$/);
        if (phoneMatch) {
          countryCodeValue = phoneMatch[1];
          phoneNumber = phoneMatch[2];
        } else {
          phoneNumber = user.phoneNumber;
        }
      }

      reset({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: phoneNumber,
        countryCode: countryCodeValue,
        role: user.role ? {
          id: user.role.id,
          _id: user.role.id,
          name: user.role.name,
        } : null,
        status: user.isActive ? statusOptions[0] : statusOptions[1],
      });
    }
  }, [userData, mode, reset]);

  const onSubmit = async (data: AddUserFormData) => {
    try {
      if (mode === "edit" && userId) {
        // Update existing user
        const roleId = getRoleId(data.role);
        
        const payload: any = {
          email: data.email,
          Applicationtype: "CORPORATE_APP",
        };
        
        // Only include optional fields if they have values
        if (data.firstName?.trim()) {
          payload.firstName = data.firstName.trim();
        }
        if (data.lastName?.trim()) {
          payload.lastName = data.lastName.trim();
        }
        if (data.phoneNumber?.trim()) {
          payload.contactNumber = `${data.countryCode || "+44"}${data.phoneNumber.trim()}`;
        }
        if (roleId) {
          payload.roleId = roleId;
        }
        payload.isActive = getStatusValue(data.status);
        
        await updateUser({ id: userId, ...payload }).unwrap();
        // Navigate back to team profiles page
        router.push(`${paths.settings.base}?activeTab=${SettingTabEnum.TEAM_PROFILES}`);
      } else {
        // Add new user
        const roleId = getRoleId(data.role);
        
        const payload: any = {
          email: data.email,
          Applicationtype: "CORPORATE_APP",
        };
        
        // Only include optional fields if they have values
        if (data.firstName?.trim()) {
          payload.firstName = data.firstName.trim();
        }
        if (data.lastName?.trim()) {
          payload.lastName = data.lastName.trim();
        }
        if (data.phoneNumber?.trim()) {
          payload.contactNumber = `${data.countryCode || "+44"}${data.phoneNumber.trim()}`;
        }
        if (roleId) {
          payload.roleId = roleId;
        }
        payload.isActive = getStatusValue(data.status);
        await addUser(payload).unwrap();
        methods.reset();
        router.push(`${paths.settings.base}?activeTab=${SettingTabEnum.TEAM_PROFILES}`);
      }
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong");
    }
  };

  const handleCancel = () => {
    methods.reset();
    setShowAddUserForm(false);
    router.push(`${paths.settings.base}?activeTab=${SettingTabEnum.TEAM_PROFILES}`);
  };

  return {
    methods,
    handleSubmit,
    onSubmit,
    handleCancel,
    countryCode,
    setValue,
    showAddUserForm,
    setShowAddUserForm,
    rolesData,
    allPermissions,
    isLoading,
    mode,
    isViewMode: mode === "view",
    isEditMode: mode === "edit",
  };
};
