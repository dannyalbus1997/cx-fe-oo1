"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BoxLayout,
  CommonSearch,
  ContainerGridLayout,
  CustomModal,
  CustomTable,
  CustomTypography,
  FormProvider,
  ItemGridLayout,
  RhfCheckbox,
  RHFTextField,
  SearchableSelect,
  SearchableSelectAsync,
  StackLayout,
  UploadFileForSlide,
} from "@root/components";
import { useGetTransactionsQuery } from "@root/services/app/transactions/transaction-api";
import { TYPE_OPTIONS } from "../cases.data";
import { type AddCaseModalProps } from "./add-case.interface";
import { useAddCaseModal } from "./use-add-case-modal";
import {
  ADD_CASE_TRANSACTIONS_COLUMNS,
  type AddCaseTransactionRow,
} from "./add-case-transactions-columns";
import { UserRoles } from "@root/enums/user-roles.enum";

const TRANSACTIONS_PAGE_SIZE = 7;

export const AddCaseModal = ({
  open,
  onClose,
  userRole,
}: AddCaseModalProps & { userRole: string }) => {
  const {
    methods,
    clientApiQuery,
    assigneeApiQuery,
    isSubmitting,
    handleSubmit,
    handleFormSubmit,
    handleClose,
  } = useAddCaseModal({ onClose, userRole });

  const caseType = methods.watch("caseType");
  const client = methods.watch("client");
  const isTransactionType =
    caseType?._id === "Transaction" || caseType?.label === "Transaction";
  const clientId = client?.id ?? (client as any)?._id ?? "";

  const [transactionSearch, setTransactionSearch] = useState("");
  const [transactionPage, setTransactionPage] = useState(1);
  const transactionsTableRef = useRef<{
    resetRowSelection?: () => void;
    onSelectedRow?: () => { original: AddCaseTransactionRow }[];
  }>(null);

  const transactionOffset = (transactionPage - 1) * TRANSACTIONS_PAGE_SIZE;

  const transactionsQueryParams = useMemo(() => {
    const baseParams: Record<string, any> = {
      limit: TRANSACTIONS_PAGE_SIZE,
      offset: transactionOffset,
      ...(transactionSearch?.trim()
        ? { search: transactionSearch.trim() }
        : {}),
    };

    if (userRole === UserRoles.SUPER_ADMIN && clientId) {
      baseParams.clientId = clientId;
    }

    return baseParams;
  }, [clientId, transactionOffset, transactionSearch, userRole]);

  const { data: transactionsResponse, isLoading: isTransactionsLoading } =
    useGetTransactionsQuery(transactionsQueryParams, {
      skip:
        !open ||
        !isTransactionType ||
        (userRole === UserRoles.SUPER_ADMIN && !clientId),
    });

  const rawRecords = (transactionsResponse as any)?.data?.records ?? [];
  const transactionRecords: AddCaseTransactionRow[] = rawRecords.map(
    (r: any) => ({
      transactionId: r.transactionId ?? r.id ?? "—",
      transferType: r.transferType ?? r.type ?? "—",
      customer: r.customer ?? r.client ?? "—",
      beneficiary: r.beneficiary ?? "—",
      debitCredit: r.debitCredit ?? r.debitCreditType ?? "—",
      currency: r.currency ?? r.currencyCode ?? "—",
      amount: r.amount ?? r.amountWithCurrency ?? "—",
    }),
  );
  const transactionMeta = (transactionsResponse as any)?.data?.meta;
  const transactionTotal = transactionMeta?.total ?? 0;
  const transactionTotalPages = Math.max(
    1,
    transactionMeta?.pages ??
      Math.ceil(transactionTotal / TRANSACTIONS_PAGE_SIZE),
  );
  const transactionCurrentPage = transactionMeta?.page ?? transactionPage;

  useEffect(() => {
    if (!clientId) setTransactionPage(1);
  }, [clientId]);

  useEffect(() => {
    if (open) transactionsTableRef.current?.resetRowSelection?.();
  }, [open]);

  const onSubmitWithTransactionIds = (data: any) => {
    const selectedRows = transactionsTableRef.current?.onSelectedRow?.() ?? [];
    const transactionIds = selectedRows
      .map((r) => r.original?.transactionId)
      .filter((id): id is string => Boolean(id && id !== "—"));
    return handleFormSubmit({ ...data, transactionIds });
  };

  return (
    <CustomModal
      open={open}
      onClose={handleClose}
      title="Add Case"
      acceptText="Create Case"
      rejectText="Cancel"
      onAccept={handleSubmit(onSubmitWithTransactionIds)}
      isLoading={isSubmitting}
      maxWidth="md"
    >
      <FormProvider
        methods={methods}
        onSubmit={handleSubmit(onSubmitWithTransactionIds)}
      >
        <ContainerGridLayout spacing={2}>
          {userRole === UserRoles.SUPER_ADMIN && (
            <ItemGridLayout xs={12} md={6}>
              <SearchableSelectAsync
                name="client"
                label="Client"
                placeholder="Select client"
                required
                apiQuery={clientApiQuery}
                getOptionLabel={(option: any) =>
                  [option?.firstName, option?.lastName]
                    .filter(Boolean)
                    .join(" ") ||
                  option?.email ||
                  option?.id ||
                  ""
                }
                isOptionEqualToValue={(option: any, value: any) =>
                  option?.id === value?._id
                }
                onChangeHandler={(
                  _event: any,
                  newValue: any,
                  onChange: (val: any) => void,
                ) => {
                  if (!newValue) {
                    onChange(null);
                    return;
                  }
                  const label =
                    [newValue?.firstName, newValue?.lastName]
                      .filter(Boolean)
                      .join(" ") ||
                    newValue?.email ||
                    newValue?.id;
                  onChange({ _id: newValue.id, id: newValue.id, label });
                }}
                noOptionsText="No users found"
              />
            </ItemGridLayout>
          )}
          <ItemGridLayout xs={12} md={6}>
            <SearchableSelect
              name="caseType"
              label="Case Type"
              required
              placeholder="Select"
              options={TYPE_OPTIONS}
              getOptionLabel={(option: { _id: string; label: string }) =>
                option?.label
              }
            />
          </ItemGridLayout>
          <ItemGridLayout
            xs={12}
            md={userRole === UserRoles.SUPER_ADMIN ? 12 : 6}
          >
            <RHFTextField
              name="title"
              label="Title"
              placeholder="Title"
              fullWidth
              required
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12} md={6}>
            <RHFTextField
              name="description"
              label="Description"
              placeholder="Write reason here.."
              fullWidth
              multiline
              rows={4}
            />
          </ItemGridLayout>
          <ItemGridLayout xs={12} md={6}>
            <UploadFileForSlide
              name="attachment"
              label="Attachment"
              accept="application/pdf,image/jpeg,image/png,image/jpg"
              labelText="Drag and drop files here, or click to select files"
              subLabelText="Max size: 3MB. Supported: JPG, PNG and PDF"
            />
          </ItemGridLayout>
          {userRole === UserRoles.SUPER_ADMIN && (
            <>
              <ItemGridLayout xs={12} md={6}>
                <SearchableSelectAsync
                  name="assignee"
                  label="Assignee"
                  placeholder="Select assignee"
                  apiQuery={assigneeApiQuery}
                  getOptionLabel={(option: any) =>
                    [option?.firstName, option?.lastName]
                      .filter(Boolean)
                      .join(" ") ||
                    option?.email ||
                    ""
                  }
                  isOptionEqualToValue={(option: any, value: any) =>
                    option?.id === value?._id
                  }
                  onChangeHandler={(
                    _event: any,
                    newValue: any,
                    onChange: (val: any) => void,
                  ) => {
                    if (!newValue) {
                      onChange(null);
                      return;
                    }
                    const label =
                      [newValue?.firstName, newValue?.lastName]
                        .filter(Boolean)
                        .join(" ") ||
                      newValue?.email ||
                      newValue?.id;
                    onChange({ _id: newValue.id, label });
                  }}
                  noOptionsText="No users found"
                />
              </ItemGridLayout>
              <ItemGridLayout
                xs={12}
                md={6}
                customStyles={{ display: "flex", alignItems: "center" }}
              >
                <RhfCheckbox name="isShared" label="Share with Client" />
              </ItemGridLayout>
            </>
          )}

          {isTransactionType && (
            <ItemGridLayout xs={12} customStyles={{ mt: 2 }}>
              <StackLayout spacing={1.5}>
                <StackLayout
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  flexWrap="wrap"
                  gap={1.5}
                >
                  <CustomTypography
                    variant="h6"
                    customStyles={{ color: "grayscale.900", fontWeight: 600 }}
                  >
                    Transactions
                  </CustomTypography>
                  {(userRole !== UserRoles.SUPER_ADMIN || clientId) && (
                    <CommonSearch
                      label="Search..."
                      startAdornment
                      setSearchBy={(q: any) => {
                        setTransactionSearch(q ?? "");
                        setTransactionPage(1);
                      }}
                    />
                  )}
                </StackLayout>
                {userRole === UserRoles.SUPER_ADMIN && !clientId ? (
                  <CustomTypography
                    variant="body2"
                    customStyles={{ color: "grayscale.600", py: 2 }}
                  >
                    Select a client to view transactions.
                  </CustomTypography>
                ) : (
                  <>
                    <BoxLayout
                      customStyles={{
                        maxHeight: 360,
                        overflow: "auto",
                        scrollbarWidth: "none",
                      }}
                    >
                      <CustomTable
                        ref={transactionsTableRef}
                        columns={ADD_CASE_TRANSACTIONS_COLUMNS}
                        data={transactionRecords}
                        isLoading={isTransactionsLoading}
                        isError={false}
                        isSuccess={!isTransactionsLoading}
                        isFetching={false}
                        isPagination={transactionTotalPages > 1}
                        totalPages={transactionTotalPages}
                        currentPage={transactionCurrentPage}
                        onPageChange={setTransactionPage}
                        showSerialNo={false}
                      />
                    </BoxLayout>
                    {!isTransactionsLoading && transactionTotal > 0 && (
                      <CustomTypography
                        variant="caption"
                        customStyles={{ color: "grayscale.600" }}
                      >
                        Showing{" "}
                        {(transactionCurrentPage - 1) * TRANSACTIONS_PAGE_SIZE +
                          1}{" "}
                        -{" "}
                        {Math.min(
                          transactionCurrentPage * TRANSACTIONS_PAGE_SIZE,
                          transactionTotal,
                        )}{" "}
                        out of {transactionTotal}
                      </CustomTypography>
                    )}
                  </>
                )}
              </StackLayout>
            </ItemGridLayout>
          )}
        </ContainerGridLayout>
      </FormProvider>
    </CustomModal>
  );
};
