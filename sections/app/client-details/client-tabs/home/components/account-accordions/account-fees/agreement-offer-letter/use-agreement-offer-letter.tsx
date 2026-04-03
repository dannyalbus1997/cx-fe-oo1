"use client";

import { useState, useCallback, useMemo, useRef } from "react";
import jsPDF from "jspdf";
import {
  getIntro,
  getAgreementContent,
  formatAgreementDateTime,
} from "./agreement-offer-letter.data";
import {
  useGetAccountFeeRecommendationByIdQuery,
  useUpdateAccountFeeRecommendationMutation,
} from "@root/services/app/home/home-api";
import toast from "react-hot-toast";
import html2canvas from "html2canvas";
import type { AgreementOfferLetterModalProps } from "./agreement-offer-letter.interface";

type FeeDirection = {
  maxFee: number;
  minFee: number;
  baseFee: number;
  percentage: number;
};

const formatUsd = (value: number) =>
  `USD ${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const formatFeeValue = (dir: FeeDirection): string => {
  const { baseFee, percentage, minFee, maxFee } = dir;
  if (baseFee === 0 && percentage === 0 && minFee === 0 && maxFee === 0)
    return "Free";
  const parts: string[] = [];
  if (baseFee > 0) parts.push(formatUsd(baseFee));
  if (percentage > 0) parts.push(`${percentage}%`);
  return parts.length ? parts.join(" + ") : "Free";
};

export const useAgreementOfferLetter = (props: AgreementOfferLetterModalProps) => {
  const { onClose, offerLetterId, companyId, agreementContext } = props;
  const [acknowledged, setAcknowledged] = useState(false);
  const pdfContentRef = useRef<HTMLDivElement>(null);

  const [updateAccountFeeRecommendation] = useUpdateAccountFeeRecommendationMutation();

  const queryArg = useMemo(
    () =>
      offerLetterId
        ? { id: offerLetterId, companyId: companyId ?? undefined }
        : { id: '', companyId: undefined as string | undefined },
    [offerLetterId, companyId],
  );
  const { data: accountFeeRecommendationResponse } = useGetAccountFeeRecommendationByIdQuery(queryArg, {
    skip: !offerLetterId,
  });
  const accountFeeRecommendation = accountFeeRecommendationResponse?.data;

  const pricingRows = useMemo(() => {
    if (!accountFeeRecommendation) return null;
    const { monthlyFee, balance, customFeeTypes } = accountFeeRecommendation as {
      monthlyFee?: { monthlyFee?: number; monthlyFeeEnabled?: boolean };
      balance?: {
        minimumBalanceLimit?: number;
        applyMinimumBalanceLimit?: boolean;
      };
      customFeeTypes?: Record<
        string,
        { incoming: FeeDirection; outgoing: FeeDirection; isEnabled?: boolean }
      >;
    };

    const monthlyFeeVal = monthlyFee?.monthlyFee ?? 0;
    const monthlyFeeEnabled = monthlyFee?.monthlyFeeEnabled ?? false;
    const monthlyDisplay = monthlyFeeEnabled
      ? `${formatUsd(monthlyFeeVal)} / month`
      : "USD 0.00 / month";

    const minBalance = balance?.minimumBalanceLimit ?? 0;
    const applyMinBalance = balance?.applyMinimumBalanceLimit ?? false;
    const minBalanceDisplay = applyMinBalance ? formatUsd(minBalance) : "USD 0.00";

    let incomingLabel = "Free";
    let outgoingLabel = "Free";
    if (customFeeTypes && typeof customFeeTypes === "object") {
      const entries = Object.values(customFeeTypes).filter(
        (t) => t?.incoming != null || t?.outgoing != null
      );
      const incomingFees = entries.map((t) => t?.incoming).filter(Boolean) as FeeDirection[];
      const outgoingFees = entries.map((t) => t?.outgoing).filter(Boolean) as FeeDirection[];
      if (incomingFees.length) {
        const hasNonZero = incomingFees.some(
          (d) => d.baseFee !== 0 || d.percentage !== 0 || d.minFee !== 0 || d.maxFee !== 0
        );
        incomingLabel = hasNonZero
          ? incomingFees.map((d) => formatFeeValue(d)).filter((s) => s !== "Free")[0] ?? "Free"
          : "Free";
      }
      if (outgoingFees.length) {
        const hasNonZero = outgoingFees.some(
          (d) => d.baseFee !== 0 || d.percentage !== 0 || d.minFee !== 0 || d.maxFee !== 0
        );
        outgoingLabel = hasNonZero
          ? outgoingFees.map((d) => formatFeeValue(d)).filter((s) => s !== "Free")[0] ?? "Free"
          : "Free";
      }
    }

    return {
      monthlyDisplay,
      minBalanceDisplay,
      incomingLabel,
      outgoingLabel,
    };
  }, [accountFeeRecommendation]);

  const signatureInfo = useMemo(() => {
    const rec = accountFeeRecommendation as {
      status?: string;
      signedAt?: string | null;
      signedBy?: string | null;
      createdAt?: string;
    } | undefined;
    const status = rec?.status ?? "Unsigned";
    const signedBy = rec?.signedBy ?? "";
    const dateTime = rec?.signedAt ?? rec?.createdAt;
    const formattedDateTime = dateTime
      ? formatAgreementDateTime(dateTime)
      : "—";
    return {
      status: status === "Signed" ? "Signed" : status === "Draft" ? "Draft" : "Unsigned",
      signedBy,
      ipAddress: "—",
      ipLocation: "—",
      deviceId: "—",
      dateTime: formattedDateTime,
    };
  }, [accountFeeRecommendation]);

  const context = useMemo(() => ({
    date: agreementContext?.date ?? formatAgreementDateTime(new Date().toISOString()),
    companyName: agreementContext?.companyName ?? "—",
    customerName: agreementContext?.customerName ?? "—",
    customerAddress: agreementContext?.customerAddress ?? "—",
  }), [agreementContext]);

  const agreementText = useMemo(() => getAgreementContent(context), [context]);
  const introText = useMemo(() => getIntro(context), [context]);

  const handleClose = useCallback(() => {
    setAcknowledged(false);
    onClose();
  }, [onClose]);

  const handleDownloadPdf = useCallback(async () => {
    const el = pdfContentRef.current;
    if (!el) {
      toast.error("Content not ready for download");
      return;
    }
    try {
      const origOverflow = el.style.overflow;
      const origHeight = el.style.height;
      el.style.overflow = "visible";
      el.style.height = "auto";
      el.style.minHeight = `${el.scrollHeight}px`;

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      el.style.overflow = origOverflow;
      el.style.height = origHeight;
      el.style.minHeight = "";

      const imgData = canvas.toDataURL("image/png");
      const doc = new jsPDF("p", "mm", "a4");
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 0;
      const contentWidth = pageWidth - 2 * margin;
      const imgWidth = contentWidth;
      const imgHeight = (canvas.height * contentWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;
      let page = 0;

      doc.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = -pageHeight * (page + 1);
        doc.addPage();
        doc.addImage(imgData, "PNG", margin, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        page += 1;
      }

      doc.save("agreement-offer-letter.pdf");
      toast.success("PDF downloaded successfully");
    } catch (err: any) {
      toast.error(err?.message ?? "Failed to generate PDF");
    }
  }, []);

  const handleSendOfferLetter = useCallback(async () => {
    const isEditWithUnsigned =
      offerLetterId && signatureInfo.status === "Unsigned";
    if (isEditWithUnsigned) {
      try {
        await updateAccountFeeRecommendation({
          id: offerLetterId,
        }).unwrap();
        toast.success("Status updated successfully");
        handleClose();
      } catch (error: any) {
        const message =
          error?.data?.message ?? error?.message ?? "Failed to update status";
        toast.error(message);
      }
    } else {
      handleClose();
    }
  }, [
    offerLetterId,
    signatureInfo.status,
    updateAccountFeeRecommendation,
    handleClose,
  ]);

  const handleAcknowledgeChange = useCallback((_e: unknown, checked: boolean) => {
    setAcknowledged(checked);
  }, []);

  return {
    introText,
    handleClose,
    pricingRows,
    offerLetterId,
    acknowledged,
    agreementText,
    signatureInfo,
    pdfContentRef,
    handleDownloadPdf,
    handleSendOfferLetter,
    handleAcknowledgeChange,
    accountFeeRecommendation,
  };
};
