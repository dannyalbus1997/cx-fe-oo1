export const API_ENDPOINTS = {
    PAYMENT_SCHEDULERS: {
        GET: '/payment-schedulers',
        POST: '/payment-schedulers',
    },
    TRANSACTIONS: {
        POST: '/transactions/internal-transfer',
        POST_PAYOUT: '/transactions/beneficiary-payout',
        POST_TRANSACTION_SCHEDULER: '/transactions/schedule',
        POST_TRANSACTION_FEE: '/transaction-fee/processing-fee'
    },
    DROPDOWNS: {
        GET_SENDER_ACCOUNTS: "/accounts/sender",
        GET_RECEIVERS_ACCOUNTS: "/accounts/receiver",
        GET_BENEFICIARIES: "/accounts/beneficiaries",
        GET_SERVICE_PROVIDER_LIST: "/service-provider/list",
        GET_ACCOUNTS: "/accounts",
    },
    STATEMENTS: {
        GET_STATEMENT: "/statement",
    },

    USERS_ACCOUNTS: {
        GET_ACCOUNTS: '/accounts',
        GET_ACCOUNT_BY_ID: '/accounts/{id}',
        GET_TRANSACTIONS_BY_ACCOUNT: '/transactions/by-account',
        GET_TRANSACTIONS_LIMITS: "/acc-transaction-limits",
        GET_MY_REQUESTS: '/accounts/requests/company-admin',
        GET_TRANSACTION_ACCOUNT_DETAILS_DOWNLOAD: '/transactions/by-account/download',
        ACCOUNT_REQUEST: "/accounts/request",
        GET_TRANSACTIONS_DETAILS: '/transactions',
    },
    SHARE: {
        GET_COUNTRIES: '/share/countries',
        GET_CURRENCIES: '/share/currencies',
    },

    REFERENCE_DATA: {
        GET_COUNTRIES: '/reference-data/countries',
    },

    COMPANIES: {
        GET_COMPANY_BY_ID: '/companies',
        GET_COMPANY_NOTES: '/company-notes',
        POST_COMPANY_NOTES: '/company-notes',
        REMOVE_ACCOUNT_MANAGER: '/companies/{id}/account-manager-remove',
        ASSIGN_ACCOUNT_MANAGER: '/dashboard/update-applicant-status',
        GET_ACCOUNT_MANAGERS: '/users',
    },

    HOME: {
        GET_HOME: '/home',
        GET_ACTIVITY_LOG: '/home/activity-logs',
        GET_ACCOUNT_FEE_RECOMMENDATIONS: '/home/account-fee-recommendations',
        POST_ACCOUNT_FEE_RECOMMENDATIONS: '/home/account-fee-recommendations',
        PUT_ACCOUNT_FEE_RECOMMENDATION: '/home/account-fee-recommendations/{id}',
        DELETE_ACCOUNT_FEE_RECOMMENDATIONS: '/home/account-fee-recommendations/{id}',
        GET_ACCOUNT_FEE_RECOMMENDATION_BY_ID: '/home/account-fee-recommendations/{id}',
    },

    SETTINGS_ACCOUNTS: {
        GET_ACCOUNTS: '/accounts',
    },
    MASS_PAYOUT: {
        MASS_PAYOUT: '/mass-payout',
        GET_MASS_PAYOUT_BY_ID: '/mass-payout/{id}',
        GET_WIDGETS: '/mass-payout/widgets',
        POST_CSV_VALIDATION: "/mass-payout/csv-validation",
        POST_BENEFICIARIES_MANUAL: "/mass-payout/beneficiaries/manual",
        GET_BENEFICIARIES: "/beneficiaries",
        GET_BENEFICIARIES_ACCOUNTS: "/beneficiaries/beneficiary-accounts",
    },
    CRYPTO_WALLETS: {
        GET_CRYPTO_WALLETS: '/crypto-wallets',
        POST_CRYPTO_WALLET: '/crypto-wallets',
        UPDATE_CRYPTO_WALLET_STATUS: '/crypto-wallets/status',
    },
    ACCOUNTS_CRYPTO: {
        POST_ACCOUNTS_CRYPTO: 'crypto-wallet-requests',
        GET_ACCOUNTS_CRYPTO: 'crypto-wallet-requests',
        GET_ACCOUNTS_CRYPTO_BY_ID: 'crypto-wallet-requests/{id}',
        UPDATE_ACCOUNTS_CRYPTO_STATUS: 'crypto-wallet-requests/{id}/status',
    }
}