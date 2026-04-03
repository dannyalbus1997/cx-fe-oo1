"use client";

import React from "react";
import {
  BoxLayout,
  CommonDivider,
  ItemGridLayout,
  CustomTypography,
  ContainerGridLayout,
} from "@root/components";
import { getQuestionnaireData } from "./signup-questionnaire.data";
import type { SignupQuestionnaireProps } from "./signup-questionnaire.interface";

const SignupQuestionnaire: React.FC<SignupQuestionnaireProps> = ({ companyInfo }) => {
  const questionnaireData = getQuestionnaireData(companyInfo);

  return (
    <BoxLayout>
      {questionnaireData.map((section, sectionIndex) => (
        <React.Fragment key={sectionIndex}>
          <CommonDivider
            customStyles={{
              mb: 2.5,
              height: "2px",
              borderWidth: "1px",
              borderColor: "primary.50",
            }}
          />
          <BoxLayout display="flex" flexDirection="column" gap={1} customStyles={{ mb: 2 }}>
            <CustomTypography variant="textLgMedium" color="grayscale.900">
              {section.title}
            </CustomTypography>
            <CustomTypography variant="textMd" color="grayscale.500">
              {section.description}
            </CustomTypography>
          </BoxLayout>

          {/* Questions */}
          <ContainerGridLayout spacing={2} customStyles={{ mb: sectionIndex === questionnaireData.length - 1 ? 0 : 3 }}>
            {section.questions.map((item, questionIndex) => (
              <ItemGridLayout
                key={questionIndex}
                customStyles={{ display: "flex", flexDirection: "column", gap: 1 }}
              >
                <CustomTypography variant="textMdMedium" color="grayscale.700">
                  {item.question}
                </CustomTypography>
                <CustomTypography variant="textSm" color="grayscale.500">
                  {item.answer}
                </CustomTypography>
              </ItemGridLayout>
            ))}
          </ContainerGridLayout>
        </React.Fragment>
      ))}
    </BoxLayout>
  );
};

export default SignupQuestionnaire;
