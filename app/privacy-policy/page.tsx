import React from "react";
import { Box, Typography } from "@mui/material";

interface PolicySectionI {
  id: number;
  title: string;
  description?: string;
  subSections?: {
    title: string;
    description?: string;
    items?: string[];
  }[];
  items?: string[];
}

const PrivacyPolicyPage = () => {
  const policyData: PolicySectionI[] = [
    {
      id: 1,
      title: "What information do we collect?",
      subSections: [
        {
          title: "Information you provide to us",
          description:
            "We collect personal information that you voluntarily provide to us when you express interest in our services, participate in activities on the website, or contact us directly.",
        },
        {
          title: "Personal Information Provided by You:",
          items: [
            "Names",
            "Email addresses",
            "Company website",
            "Company location",
          ],
        },
        {
          title: "Sensitive Information:",
          description:
            "When necessary and with your consent or as permitted by law, we may collect:",
          items: ["Financial data", "Creditworthiness data", "Biometric data"],
        },
      ],
      description:
        "All personal information must be accurate and complete. You must notify us of any changes to your personal information.",
    },
    {
      id: 2,
      title: "Information from other sources",
      description:
        "We may obtain limited information from public databases, marketing partners, and other external sources to enhance our services and maintain accurate records. This may include contact details, social media profiles, and behavioral data.",
    },
    {
      id: 3,
      title: "How do we process your information?",
      description: "We use your personal information to:",
      items: [
        "Provide, maintain, and improve our Services",
        "Communicate with you, including sending updates or service-related information",
        "Ensure security and prevent fraud",
        "Comply with legal obligations",
        "Protect individual safety and vital interests when necessary",
      ],
    },
    {
      id: 4,
      title:
        "What legal bases do we rely on to process your personal information?",
      description: "We process your data under the following legal bases:",
      items: [
        "Consent: You have given clear consent for us to process your personal data for a specific purpose.",
        "Contractual necessity: Processing is necessary for a contract or to take steps at your request before entering a contract.",
        "Legitimate interests: Processing is necessary for our legitimate business interests and does not override your data protection rights.",
        "Legal obligations: To comply with applicable Slovak and EU laws, including Act No. 297/2008 Coll. on the Prevention of Legalisation of Proceeds of Crime and Terrorist Financing (AML Act), and related obligations as a regulated Virtual Asset Service Provider (VASP).",
        "Vital interests: To protect your or another individual's life or safety.",
      ],
    },
    {
      id: 5,
      title: "When and with whom do we share your personal information?",
      description: "We may share your information with third parties such as:",
      items: [
        "Service providers (e.g., CRM and cloud storage vendors)",
        "Business partners and affiliates",
        "In connection with business transfers (e.g., mergers or acquisitions)",
        "All third-party partners are required to maintain confidentiality and security of the data.",
      ],
    },
    {
      id: 6,
      title: "How long do we keep your information?",
      description:
        "We retain your personal information for as long as necessary to fulfill the purposes outlined in this notice, or for a longer period if required by law. When we no longer need your information, we will securely delete or anonymize it.",
    },
    {
      id: 7,
      title: "How do we keep your information safe?",
      description:
        "We implement appropriate technical and organizational measures to protect your personal information. However, no system is completely secure, and we encourage you to access our services in a secure environment.",
    },
    {
      id: 8,
      title: "Do we collect information from minors?",
      description:
        "We do not knowingly collect or market to individuals under 18 years of age. If we discover that we have collected data from a minor, we will promptly delete it. If you believe we have collected information from a minor, please contact us at info@cosmonyx.co.",
    },
    {
      id: 9,
      title: "What are your privacy rights?",
      description: "Depending on your location, you may have the right to:",
      items: [
        "Request access to the data we hold about you",
        "Request correction or deletion of your data",
        "Object to or restrict certain data processing activities",
        "Withdraw consent at any time",
        "You can exercise your rights by contacting info@cosmonyx.co.",
      ],
    },
    {
      id: 10,
      title: "Controls for do-not-track features",
      description:
        "We do not currently respond to Do-Not-Track (DNT) browser signals due to the lack of a consistent industry standard. We will update this notice if this changes.",
    },
    {
      id: 11,
      title: "Do we make updates to this notice?",
      description:
        'We may update this notice to remain compliant with applicable laws. The updated version will be indicated by a "Last updated" date, and we encourage you to review this notice regularly.',
    },
    {
      id: 12,
      title: "How can you contact us about this notice?",
      description: "If you have questions or comments, please contact us at:",
      subSections: [
        {
          title: "",
          items: [
            "Email: info@cosmonyx.co",
            "Address: Cosmonyx s.r.o., Dunajská 66 Bratislava - mestská časť Staré Mesto 811 08, Slovakia",
          ],
        },
      ],
    },
    {
      id: 13,
      title:
        "How can you review, update, or delete the data we collect from you?",
      description:
        "To request access, updates, or deletion of your data, please contact info@cosmonyx.co. We will respond in accordance with applicable laws.",
    },
  ];

  return (
    <Box
      sx={{
        padding: {
          xl: "20px 120px",
          lg: "20px 100px",
          md: "20px 60px",
          sm: "20px 38px",
          xs: "20px 20px",
        },
      }}
    >
      <Box
        sx={{
          mb: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "start",
          flexWrap: "wrap",
        }}
      >
        <Typography variant="lg">Privacy Policy</Typography>
        <Typography variant="textLg" sx={{ my: 4 }}>
          Last updated on 10th May 2025
        </Typography>
        <Typography variant="textLg" sx={{ mb: 1 }}>
          This privacy notice for Cosmonyx s.r.o. ("we", "us", or "our"),
          describes how and why we might collect, store, use, and/or share
          ("process") your information when you use our services ("Services"),
          such as when you: Visit our website at www.cosmonyx.co, or any website
          of ours that links to this privacy notice. Engage with us in other
          related ways, including any sales, marketing, or events. Questions or
          concerns? Reading this privacy notice will help you understand your
          privacy rights and choices. If you do not agree with our policies and
          practices, please do not use our Services. If you still have any
          questions or concerns, please contact us at info@cosmonyx.co.
        </Typography>
      </Box>

      {policyData?.map((section) => (
        <Box
          key={section.id}
          sx={{
            mb: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            flexWrap: "wrap",
          }}
        >
          <Typography variant="textLgBold" sx={{ mb: 1 }}>
            {section.title}
          </Typography>

          {section.description && (
            <Typography variant="textLg" sx={{ mb: 1 }}>
              {section.description}
            </Typography>
          )}

          {section.subSections?.map((subSection, index) => (
            <Box
              key={index}
              sx={{
                mb: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                flexWrap: "wrap",
              }}
            >
              {subSection.title && (
                <Typography variant="textLgBold" sx={{ mb: 1 }}>
                  {subSection.title}
                </Typography>
              )}
              {subSection.description && (
                <Typography variant="textLg" sx={{ mb: 1 }}>
                  {subSection.description}
                </Typography>
              )}
              {subSection.items?.map((item, itemIndex) => (
                <Typography
                  key={itemIndex}
                  variant="textLg"
                  sx={{ mb: 0.8, display: "flex", alignItems: "flex-start" }}
                >
                  <Box component="span">{item}</Box>
                </Typography>
              ))}
            </Box>
          ))}

          {section.items && (
            <Box>
              {section.items.map((item, index) => (
                <Typography
                  key={index}
                  variant="textLg"
                  sx={{ mb: 0.8, display: "flex", alignItems: "flex-start" }}
                >
                  <Box component="span">{item}</Box>
                </Typography>
              ))}
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default PrivacyPolicyPage;
