import { useRouter } from "next/navigation";
import { useGetAccountByIdQuery } from "@root/services/app/users-accounts/users-accounts.api";
import { useMemo } from "react";
import { mapAccountDetails } from "./account-details.data";

const useAccountDetails = (selectedCardId: string) => {
    const router = useRouter();

    const { data: accountDetails, isLoading } = useGetAccountByIdQuery(selectedCardId, {
        skip: !selectedCardId,
    });

    const singleAccountData = accountDetails?.data;

    const mappedAccountDetails = useMemo(() => {
        return mapAccountDetails(singleAccountData);
    }, [singleAccountData]);

    const handleMakePayment = () => {
        router.push("/transfer-and-payments/make-payment");
    };
    return {
        isLoading,
        handleMakePayment,
        singleAccountData,
        mappedAccountDetails
    };
};

export default useAccountDetails;

