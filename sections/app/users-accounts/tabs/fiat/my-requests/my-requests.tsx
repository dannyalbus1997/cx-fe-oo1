"use client";

import { useMyRequests } from "./use-my-requests";
import { MyRequestTableColumns } from "./my-request.data";
import { BoxLayout, BasicCard, CustomTable, CommonSearch } from "@root/components";

const MyRequests = () => {
    const { 
        myRequestsRecords, 
        isLoading, 
        isError, 
        isSuccess, 
        totalPages, 
        currentPage, 
        handleSearch,
        handlePageChange 
    } = useMyRequests();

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
                columns={MyRequestTableColumns}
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

export default MyRequests;