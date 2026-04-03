"use client";

import React, { useState } from "react";
import { Stack } from "@mui/material";
import { CustomAccordion } from "@root/components";
import AccountFees from "./account-fees/account-fees";
import AccountManager from "./account-manager/account-manager";
import AccountInformation from "./account-information/account-information";
import EmailNotifications from "./email-notifications/email-notifications";
import SignupQuestionnaire from "./signup-questionnaire/signup-questionnaire";
import type { AccountAccordionsCardProps } from "./account-accordions-card.interface";

const AccountAccordionsCard: React.FC<AccountAccordionsCardProps> = ({ companyInfo }) => {
  const [expanded, setExpanded] = useState<string>("");

  const accordionItems = [
    { title: "Account Information", component: <AccountInformation companyInfo={companyInfo} /> },
    { title: "Account Manager", component: <AccountManager companyInfo={companyInfo} /> },
    { title: "Account Fees (Offer Letter)", component: <AccountFees /> },
    { title: "Signup Questionnaire", component: <SignupQuestionnaire companyInfo={companyInfo} /> },
    { title: "Email Notifications", component: <EmailNotifications /> },
  ];

  return (
    <Stack>
      {accordionItems.map((item, index) => {
        const isExpanded = expanded === item.title;
        const isFirst = index === 0;
        const isLast = index === accordionItems.length - 1;

        return (
          <CustomAccordion
            key={index}
            title={item.title}
            expanded={isExpanded}
            setExpanded={() => setExpanded(isExpanded ? "" : item.title)}
            titleVariant="xlMedium"
            sxParentAccordion={{
              backgroundColor: "common.white",
              borderRadius: "25px",
              mt: isFirst ? 0 : undefined,
              mb: isLast ? 0 : 2,
              "&:before": { display: "none" },
            }}
            sxAccordionSummary={{
              px: 2,
              py: 1.5,
              minHeight: "48px",
              "& .MuiAccordionSummary-content": {
                my: 0,
              },
            }}
          >
            {item.component}
          </CustomAccordion>
        );
      })}
    </Stack>
  );
};

export default AccountAccordionsCard;
