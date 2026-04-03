"use client";
import { useRouter } from "next/navigation";

const useMakePayment = () => {
  const router = useRouter();

  const handleCardClick = (href: string) => {
    router?.push(href);
  };

  return {
    handleCardClick,
  };
};

export default useMakePayment;