"use client";

import { MyCryptoRequestTableColumns } from "./my-crypto-request.data";
import { useMyCryptoRequests } from "./use-my-crypto-requests";
import { BoxLayout, BasicCard, CustomTable, CommonSearch } from "@root/components";

const MyCryptoRequests = () => {
    const { 
        myRequestsRecords, 
        isLoading, 
        isError, 
        isSuccess, 
        totalPages, 
        currentPage, 
        handleSearch,
        handlePageChange 
    } = useMyCryptoRequests();

    return (
        <BasicCard customStyles={{ mt: 2 }}>
            <BoxLayout customStyles={{ my: 1 }}>
                <CommonSearch
                    label="Search..."
                    startAdornment
                    size="small"
                    setSearchBy={handleSearch}
                />
            </BoxLayout>
            <CustomTable
                data={myRequestsRecords}
                columns={MyCryptoRequestTableColumns}
                isLoading={isLoading}
                isError={isError}
                isSuccess={isSuccess}
                isPagination={true}
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={handlePageChange}
            />
        </BasicCard>
    );
};

export default MyCryptoRequests;