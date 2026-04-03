
import { SearchableSelectAsyncMultiple } from '@root/components/rhf';
import { useLazyGetReceiverAccountsDropdownQuery } from '@root/services/app/common/global-dropdowns';
import { PAGINATION } from '@shared/utils';

export const MultipleSelectRecieversAccountDropdown = (props: any) => {
  const {
    name = 'recieverAccountIds',
    label = 'Recievers Account',
    placeholder = 'Select Recievers Account',
    size = 'small',
    externalParams = {},
    required = false,
  } = props;

  const apiQueryGetRecieversAccount =
    useLazyGetReceiverAccountsDropdownQuery();

  return (
    <SearchableSelectAsyncMultiple
      name={name}
      label={label}
      placeholder={placeholder}
      apiQuery={apiQueryGetRecieversAccount}
      size={size}
      required={required}
      externalParams={{
        limit: PAGINATION?.DROPDOWNS_RECORD_LIMIT,
        ...externalParams,
      }}
    />
  );
};

export default MultipleSelectRecieversAccountDropdown;
