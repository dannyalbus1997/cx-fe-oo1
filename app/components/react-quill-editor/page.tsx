"use client";
import { BoxLayout, Button } from "@root/components";
import ReactQuillEditor from "@root/components/react-quill/ReactQuill";

export default function ChartsPage() {
  // const [, setIsChangePasswordModalOpen] =
  //   useState<boolean>(false);
  return (
    <BoxLayout customStyles={{ p: 3 }}>
      <ReactQuillEditor />

      {/* design task */}

      {/* change password modal */}
      <Button
        variant="contained"
        color="primary"
        onClick={() => {}}
      >
        Change Password
      </Button>
      {/* <ChangePassword
        isOpen={isChangePasswordModalOpen}
        onClose={() => setIsChangePasswordModalOpen(false)}
      /> */}

      {/* documents list */}
      {/* <DocumentsList /> */}
    </BoxLayout>
  );
}
