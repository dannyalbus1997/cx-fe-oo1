"use client";
import { SearchableSelectAsync } from '@root/components/rhf';
import { PAGINATION } from '@shared/utils';
import {
    BoxLayout,
    CustomTypography,
    StackLayout,
} from "@root/components";
import { managerDropdownStyles } from './ManagerDropdown.styles';
import useSingleSelectManagerDropdown from './useSingleSelectManagerDropdown';

export const SingleSelectManagerDropdown = (props: any) => {
    const {
        name = 'assignTo',
        label = 'Assign To',
        placeholder = 'Select',
        size = 'small',
        externalParams = {},
        required = false,
        disabled = false,
    } = props;

    const { apiQueryGetManagers } = useSingleSelectManagerDropdown();

    const getManagerLabel = (option: any) => {
        const fullName = `${option?.firstName || ""} ${option?.lastName || ""}`.trim();
        const roleName = option?.role?.name ? ` - (${option.role.name})` : "";
        return fullName ? `${fullName}${roleName}` : option?.email || "Unknown";
    };

    return (
        <SearchableSelectAsync
            name={name}
            label={label}
            placeholder={placeholder}
            apiQuery={apiQueryGetManagers}
            size={size}
            required={required}
            disabled={disabled}
            externalParams={{
                limit: PAGINATION?.DROPDOWNS_RECORD_LIMIT,
                applicationType: "ADMIN_APP",
                ...externalParams,
            }}
            getOptionLabel={(option: any) => getManagerLabel(option)}
            isOptionEqualToValue={(option: any, value: any) =>
                option?.id === value?.id
            }
            renderOption={((props: any, option: any, state: any) => {
                const { key, ...restProps } = props;
                const uniqueKey = option?.id
                    ? `manager-${option.id}`
                    : `manager-idx-${state?.index ?? 'unknown'}`;
                return (
                    <BoxLayout
                        component="li"
                        key={uniqueKey}
                        {...restProps}
                        customStyles={managerDropdownStyles?.selectOptionContainer}
                    >
                        <StackLayout
                            direction="column"
                            spacing={0.5}
                            customStyles={managerDropdownStyles?.flexOne}
                        >
                            <CustomTypography
                                variant="textSmMedium"
                                color="grayscale.800"
                            >
                                {getManagerLabel(option)}
                            </CustomTypography>
                            <CustomTypography
                                variant="textXs"
                                color="grayscale.500"
                            >
                                {option?.email || "---"}
                            </CustomTypography>
                        </StackLayout>
                    </BoxLayout>
                );
            }) as any}
        />
    );
};

export default SingleSelectManagerDropdown;

