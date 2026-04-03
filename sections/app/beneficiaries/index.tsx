import { Box} from '@mui/material'
import { HorizontalTabs } from '@root/components'
import React from 'react'
import FiatBeneficiaries from './fiat/fiat-beneficiaries'
import CryptoBeneficiaries from './crypto/crypto-beneficiaries'

const Beneficiaries = () => {
    const tabsArray = [
        { name: "Fiat" },
        { name: "Crypto" },
    ]
    return (
        <>
            <HorizontalTabs
                tabsArray={tabsArray}
                index={0}
            >
                {tabsArray.map((t, i) => (
                    <Box key={i}>
                        {t.name === "Fiat" && <FiatBeneficiaries/>}
                        {t.name === "Crypto" && <CryptoBeneficiaries/>}
                    </Box>
                ))}
            </HorizontalTabs>
        </>
    )
}

export default Beneficiaries

