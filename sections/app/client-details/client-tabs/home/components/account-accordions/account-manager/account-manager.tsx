"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";
import { useAccountManager } from "./use-account-manager";
import AssignManagerModal from "./modal/assign-manager-modal";
import { accountManagerStyles } from "./account-manager.style";
import { Button as CustomButton } from "@root/components/buttons";
import { BoxLayout, ChipStatus, CommonDivider, CustomTypography } from "@root/components";
import type { AccountInformationProps } from "../account-information/account-information.interface";

const AccountManager: React.FC<AccountInformationProps> = ({ companyInfo }) => {
  const {
    isLoading,
    isModalOpen,
    handleOpenModal,
    accountManagers,
    handleCloseModal,
    showAssignButton,
    handleAssignManager,
    handleRemoveAccountManager,
  } = useAccountManager(companyInfo);

  return (
    <BoxLayout>
      <CommonDivider
        customStyles={accountManagerStyles.dividerStyles}
      />
      <BoxLayout customStyles={accountManagerStyles.tableWrapper}>
        <Table sx={accountManagerStyles.table}>
          <TableBody>
            {accountManagers?.map((member, index) => (
              <TableRow key={index} sx={accountManagerStyles.tableRow}>
                <TableCell sx={accountManagerStyles.nameCell}>
                  <BoxLayout customStyles={accountManagerStyles.nameContainer}>
                    <CustomTypography variant="textMdMedium" color="grayscale.400">
                      {member.name ?? "N/A"}
                    </CustomTypography>
                  </BoxLayout>
                </TableCell>
                <TableCell sx={accountManagerStyles.roleCell}>
                  <CustomTypography variant="textMdMedium" color="grayscale.400">
                    {member.role ?? "N/A"}
                  </CustomTypography>
                </TableCell>
                <TableCell sx={accountManagerStyles.emailCell}>
                  <CustomTypography variant="textMdMedium" color="grayscale.400">
                    {member.email ?? "N/A"}
                  </CustomTypography>
                </TableCell>
                <TableCell sx={accountManagerStyles.statusCell}>
                  <BoxLayout onClick={handleRemoveAccountManager} customStyles={accountManagerStyles.statusContainer}>
                    <ChipStatus
                      label={member.status}
                      type="error"
                      size="small"
                      sx={accountManagerStyles.statusChip}
                    />
                  </BoxLayout>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </BoxLayout>

      {(showAssignButton || !companyInfo?.accountManager) && (
        <BoxLayout customStyles={accountManagerStyles.assignButtonContainer}>
          <CustomButton
            variant="contained"
            onClick={handleOpenModal}
            sx={accountManagerStyles.assignButton}
          >
            Assign Manager
          </CustomButton>
        </BoxLayout>
      )}

      {isModalOpen && (<AssignManagerModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onAccept={handleAssignManager}
        isLoading={isLoading}
      />)}
    </BoxLayout>
  );
};

export default AccountManager;
