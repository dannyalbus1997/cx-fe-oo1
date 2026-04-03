import { HorizontalTabs } from '@root/components'
import { AccountAndWalletRequests } from '../account-and-wallet-requests'
import CasesTab from './cases/cases'

export const ClientDesk = () => {
    return (

        <HorizontalTabs tabsArray={[{ name: "Cases" }, { name: "Account & Wallet Requests" }]} >
            <CasesTab />
            <AccountAndWalletRequests />
        </HorizontalTabs>

    )
}
