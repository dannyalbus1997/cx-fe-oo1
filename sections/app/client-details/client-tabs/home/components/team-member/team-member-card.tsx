"use client";

import React, { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  Avatar,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Grid2,
} from "@mui/material";
import { motion } from "framer-motion";
import { CommonCard, ChipStatus } from "@root/components";
import { Button as CustomButton } from "@root/components/buttons";
import { InviteTeamMemberModal } from "./invite-team-member-modal";

interface TeamMember {
  name: string;
  email: string;
  role: "Primary" | "Additional";
  status: "Active" | "Pending" | "Inactive";
  avatar?: string;
}

interface TeamMemberCardProps {
  teamMembers?: TeamMember[];
  onInviteClick?: () => void;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  teamMembers = [
    {
      name: "FastRemit Ltd",
      email: "abc@gmail.com",
      role: "Primary",
      status: "Active",
    },
    {
      name: "Alex",
      email: "abc@gmail.com",
      role: "Additional",
      status: "Pending",
    },
  ],
  onInviteClick,
}) => {
  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = () => {
    setOpenModal(true);
    onInviteClick?.();
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const getStatusType = (status: string) => {
    switch (status) {
      case "Active":
        return "success";
      case "Pending":
        return "warning";
      case "Inactive":
        return "error";
      default:
        return "default";
    }
  };

  const getRoleColor = (role: string) => {
    return role === "Primary" ? "secondary.50" : "grayscale.100";
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        ease: "easeOut" 
      }}
      whileHover={{
        scale: 1.01,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
    >
      <CommonCard
        customStyles={{
          width: "100%",
          bgcolor: "common.white",
          transition: "box-shadow 0.3s ease",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
          "&:hover": {
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          },
        }}
      >
      <Stack spacing={1}>
        {/* Header */}

        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, sm: 6,}}>
            <Typography variant="textLgBold" color="grayscale.800">
              Team Member
            </Typography>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6,}}  display="flex" justifyContent="flex-end">
            <CustomButton
              variant="contained"
              color="primary"
              size="small"
              onClick={handleOpenModal}
              sx={{
                bgcolor: "grayscale.900",
                "&:hover": {
                  bgcolor: "grayscale.800",
                },
                textAlign: "center",
              }}
            >
              Invite Team Member
            </CustomButton>
          </Grid2>
        </Grid2>

        <Box
          sx={{
            overflowX: "auto",
            overflowY: "auto",
            maxHeight: "400px",
            "&::-webkit-scrollbar": {
              width: "6px",
              height: "6px",
            },

            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "primary.main",
              borderRadius: "4px",
              "&:hover": {
                backgroundColor: "grayscale.500",
              },
            },
          }}
        >
          <Table sx={{ borderCollapse: "separate", borderSpacing: 0 }}>
            <TableBody>
              {teamMembers.map((member, index) => (
                <TableRow
                  key={index}
                  sx={{
                    "& td": {
                      borderBottom: "none",
                    },
                  }}
                >
                 
                  <TableCell
                    sx={{
                      p: 1.5,
                      textAlign: "start",
                      minWidth: "263px",
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                    <Avatar
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        border: "1px solid",
                        borderColor: "primary.700",
                      }}
                    >
                      {member.name.charAt(0)}
                    </Avatar>
                      <Typography variant="textMdMedium" color="grayscale.800">
                        {member.name}
                      </Typography>
                      <ChipStatus
                        label={member.role}
                        type="default"
                        size="small"
                        sx={{
                          bgcolor: getRoleColor(member.role),
                          color:
                            member.role === "Primary"
                              ? "tertiary.500"
                              : "gray.500",
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{
                      p: 1.5,
                    }}
                  >
                    <Typography variant="textSm" color="grayscale.500">
                      {member.email}
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      p: 1.5,
                      textAlign: "end",
                    }}
                  >
                    <ChipStatus
                      label={member.status}
                      type={getStatusType(member.status) as any}
                      size="small"
                      sx={{
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Stack>

      <InviteTeamMemberModal
        open={openModal}
        onClose={handleCloseModal}
        onAccept={() => {}}
      />
    </CommonCard>
    </Box>
  );
};

export default TeamMemberCard;
