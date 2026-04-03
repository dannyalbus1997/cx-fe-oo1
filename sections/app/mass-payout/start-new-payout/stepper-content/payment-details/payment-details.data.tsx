import {
    BoxLayout,
    DeleteIcon,
    ChipStatus,
    WalletIcon,
    StackLayout,
    EditActionIcon,
    SettingTrueCircleIcon,
} from "@root/components";
import MultiUserIcon from "@root/components/icons/MultiUserIcon";
import type { BeneficiaryOption, MassPayoutBeneficiaryRecord } from "./payment-details.interface";

export const cardsData = (cardsStats: any) => {
    return [
        {
            id: 1,
            title: "Beneficiarys",
            value: cardsStats?.total,
            Icon: MultiUserIcon,
        },
        {
            id: 2,
            title: "Total Amount",
            value: `£${cardsStats?.totalAmount}`,
            Icon: WalletIcon,
        },
        {
            id: 3,
            title: "Validated",
            value: `${cardsStats?.valid}/${cardsStats?.total}`,
            Icon: SettingTrueCircleIcon,
        },
    ]
}

export const BENEFICIARY_TABLE_COLUMNS = (
    handleOpenEditBeneficiaryModal: (beneficiary: MassPayoutBeneficiaryRecord) => void,
    setBeneficiaryToDelete: (beneficiary: MassPayoutBeneficiaryRecord | null) => void
) => {
    return [
        {
            id: "beneficiaryName",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "Beneficiary(s) Name",
            cell: (info: any) => info.row.original.data["First Name"] + " " + info.row.original.data["Last Name"],
            isSortable: true,
        },
        {
            id: "currency",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "Currency",
            cell: (info: any) => info.row.original.data["Currency"],
            isSortable: true,
        },
        {
            id: "beneficiariesReference",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row?.data?.["Account Number"] ?? "N/A",
            header: "Beneficiaries Reference",
            cell: (info: any) => info?.row?.original?.data?.["Account Number"] ?? "N/A",
            isSortable: true,
        },
        {
            id: "iban",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "IBAN",
            cell: (info: any) => info?.row?.original?.data["IBAN"] ?? "N/A",
            isSortable: true,
        },
        {
            id: "swiftBicCode",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "SWIFT/BIC Code",
            cell: (info: any) => info?.row?.original?.data["SWIFT/BIC Code"] ?? "N/A",
            isSortable: true,
        },
        {
            id: "address",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "Address",
            cell: (info: any) => info?.row?.original?.data["Address"] ?? "N/A",
            isSortable: true,
        },
        {
            id: "city",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "City",
            cell: (info: any) => info?.row?.original?.data["City"] ?? "N/A",
            isSortable: true,
        },
        {
            id: "postCode",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "Post Code",
            cell: (info: any) => info?.row?.original?.data["Post Code"] ?? "N/A",
            isSortable: true,
        },
        {
            id: "country",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "Country",
            cell: (info: any) => info?.row?.original?.data["Country"] ?? "N/A",
            isSortable: true,
        },
        {
            id: "amount",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "Amount",
            cell: (info: any) => info?.row?.original?.data["Amount"] ?? "N/A",
            isSortable: true,
        },
        {
            id: "validated",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "Validated",
            cell: (info: any) => info?.row?.original?.isValid ? <ChipStatus label="Yes" type="success" size="small" /> : <ChipStatus label="No" type="error" size="small" />,
            isSortable: true,
        },
        {
            id: "actions",
            accessorFn: (row: MassPayoutBeneficiaryRecord) => row,
            header: "Actions",
            cell: (info: any) => {
                const row = info?.getValue() as MassPayoutBeneficiaryRecord;
                return (
                    <StackLayout direction="row" spacing={1}>
                        <BoxLayout customStyles={{ cursor: "pointer" }} onClick={(e: any) => {
                            e.stopPropagation();
                            handleOpenEditBeneficiaryModal(row);
                        }}>
                            <EditActionIcon width="20px" height="20px" iconColor="grayscale.500" />
                        </BoxLayout>
                        <BoxLayout
                            customStyles={{ cursor: "pointer" }}
                            onClick={(e: any) => {
                                e.stopPropagation();
                                setBeneficiaryToDelete(row);
                            }}
                        >
                            <DeleteIcon width="20px" height="20px" iconColor="grayscale.500" />
                        </BoxLayout>
                    </StackLayout>
                );
            },
            isSortable: false,
        },
    ];
}

export const beneficiaryOptions: BeneficiaryOption[] = [
    {
        id: "1",
        name: "Kierra Stanton",
        accountNumber: "******5276",
        country: "United States",
        bankName: "Chase Bank",
    },
    {
        id: "2",
        name: "Marilyn Press",
        accountNumber: "******5276",
        country: "United States",
        bankName: "Chase Bank",
    },
    {
        id: "3",
        name: "Rayna Torff",
        accountNumber: "******5276",
        country: "United States",
        bankName: "Chase Bank",
    },
    {
        id: "4",
        name: "Acme Corporation",
        accountNumber: "******5276",
        country: "United States",
        bankName: "Chase Bank",
    },
];
