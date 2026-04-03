import type { CompanyData } from "../account-information/account-information.interface";

export interface QuestionItem {
    question: string;
    answer: string;
    gridSize?: { xs: number; sm: number };
}

export interface SectionData {
    title: string;
    description: string;
    questions: QuestionItem[];
}

export interface SignupQuestionnaireProps {
    companyInfo?: CompanyData;
}