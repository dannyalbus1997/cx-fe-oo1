import { Box, Checkbox, Typography } from "@mui/material";
import dayjs from "dayjs";
import Image from "next/image";
import type { AgreementContentProps } from "../agreements-interface";

export function AgreementContent({
    agreementDate,
    signatureInfo,
    username,
    address,
}: AgreementContentProps) {
    return (
        <Box
            sx={{
                border: 1,
                borderColor: "grayscale.300",
                borderRadius: 2,
                p: 3,
                bgcolor: "grayscale.50",
            }}
        >
            <Box sx={{ pb: 2, mb: 2 }}>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 1,
                    }}
                >
                    <Box style={{ marginTop: "-80px", marginBottom: "-80px" }}>
                        <Image
                            src="/meta-logo.png"
                            alt="Cosmonyx Logo"
                            width={243}
                            height={243}
                            style={{ mixBlendMode: "multiply" }}
                        />
                    </Box>
                </Box>
                <Typography
                    variant="body2"
                    sx={{
                        color: "grayscale.700",
                        textAlign: "center",
                        fontSize: "14px",
                        fontWeight: 600,
                    }}
                >
                    Personal Banking Services Agreement
                </Typography>
            </Box>

            <Typography variant="body1" sx={{ mb: 2, color: "grayscale.500" }}>
                This PERSONAL BANKING SERVICES AGREEMENT, along with any attachments,
                schedules , and exhibits attached hereto (collectively, the
                "Agreement"), is made on{" "}
                <Box
                    component="span"
                    sx={{ bgcolor: "warning.light", px: 0.5, fontWeight: 600 }}
                >
                    {dayjs(agreementDate).format("DD-MMM-YYYY hh:mm A")}
                </Box>
                , between,
            </Typography>

            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.700", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 700, display: "inline-block" }}>
                    Cosmonyx
                </Box>{" "}
                , a registered Money Services Business (MSB) in Canada with entity
                registration number BC1406436 and license number M23579425 (hereinafter
                referred to as "Cosmonyx" "we" or "us"),
            </Typography>

            <Typography
                variant="body2"
                sx={{ textAlign: "center", my: 2, color: "grayscale.600" }}
            >
                and
            </Typography>

            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.700", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 700, display: "inline-block" }}>
                    {username}
                </Box>{" "}
                with registered address {address ?? "N/A"}, (hereinafter referred to as
                "customer" or "you").
            </Typography>

            <Typography
                variant="body2"
                sx={{ mb: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                This Agreement governs the Customer's request and consent to
                electronically access their accounts at Cosmonyx through the Online
                Banking Services (the "Service"). Cosmonyx and the Customer hereby agree
                as follows:
            </Typography>

            <Typography
                sx={{
                    fontWeight: 700,
                    textAlign: "center",
                    mb: 3,
                    mt: 4,
                    color: "grayscale.500",
                }}
            >
                PERSONAL BANKING SERVICES AGREEMENT
            </Typography>

            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                BY SIGNING THE BELOW AGREEMENT AND CLICKING "I ACCEPT", "I AGREE",
                "PROCEED", OR "CONTINUE", AS APPLICABLE ON THE WEBSITE, OR BY USING ANY
                OF Cosmonyx' ONLINE BANKING SERVICES (AS DESCRIBED HEREIN), YOU AGREE TO
                BE BOUND BY AND FULLY COMPLY WITH EACH AND EVERY PROVISION OF THIS
                ONLINE BANKING SERVICES AGREEMENT.
            </Typography>

            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                Also, by accepting this Agreement, you represent and warrant that as an
                individual, you have the legal capacity to agree to and be bound by
                these terms.
            </Typography>

            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                If you do not agree to the terms of this Agreement, or if you do not
                have the legal capacity to enter into contracts, you must not sign this
                document and refrain from using the services.
            </Typography>

            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                This AGREEMENT outlines the terms and conditions under which you may use
                Cosmonyx Personal Online Banking Services. These terms and conditions
                supplement any that apply to the personal accounts you hold with us and
                any other services provided to you by us.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                1. Authority to Open Accounts and Share KYC Information
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    1.1.
                </Box>{" "}
                You acknowledge and agree that Cosmonyx Ltd has the authority to open
                accounts on behalf of the Customer with relevant banking partners for
                the purpose of providing banking services outlined in this Agreement.
                Furthermore, you authorize Cosmonyx Ltd to share Know Your Customer (KYC)
                information and any other relevant documentation with said banking
                partners as necessary for the establishment and operation of such
                accounts.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                2. Use of Services
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    2.1.
                </Box>{" "}
                To use our services, you must meet the eligibility criteria, provide us
                with the information requested, and complete any documents required by
                us. Nothing in this agreement should be interpreted as an obligation on
                our part to offer a service.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    2.2.
                </Box>{" "}
                You must use each service in accordance with the applicable terms and
                conditions and for legitimate and lawful purposes. It is prohibited to
                use a service in an unusual or improper manner, including for activities
                that are fraudulent, unlawful, or dishonest, that we deem
                unsatisfactory, that are defamatory, or that might jeopardize the
                security, integrity, or efficiency of our services or third-party
                services.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    2.3.
                </Box>{" "}
                We may monitor how you use a service. While monitoring a service, we may
                notify a regulatory authority and provide such authority with
                information, and we have no liability in that respect.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                3. Access and Responsibility
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    3.1.
                </Box>{" "}
                Your personal account is intended for your exclusive use. You should not
                share access credentials or authorize others to use your account on your
                behalf. It is crucial to maintain the confidentiality of your account
                information, including passwords, PINs, and any other security measures
                we provide to ensure the security of your account.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    3.2.
                </Box>{" "}
                We will not be responsible for any transactions processed or actions
                taken by any individual who accesses your account with or without your
                authorization. It is your responsibility to safeguard the access to your
                account to prevent unauthorized transactions and potential financial
                loss.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                4. Deposits & Payments
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    4.1.
                </Box>{" "}
                We reserve the right to reject certain deposits to your account. In
                particular, we may reject a deposit if the deposit does not comply with
                applicable laws and standards or is in a currency other than the
                currency of the account.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    4.2.
                </Box>{" "}
                You are responsible for complying with the legal and regulatory
                provisions that apply to you and your transfer instructions. You warrant
                that the transfer instruction you issue do not directly or indirectly
                violate the applicable laws and regulations (including economic
                sanctions). You also acknowledge that it is strictly prohibited to
                include malicious content in any message or file accompanying a payment
                instruction. We may suspend or refuse to process any instrument or
                payment instruction, without incurring liability, if we have grounds to
                doubt the lawfulness or compliance of the payment.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    4.3.
                </Box>{" "}
                Domestic or foreign regulations (including regulations on currency
                exchange control in effect in certain countries), the rules set by
                financial institutions, and other events beyond our control may result
                in a delay, hold, or failure to execute a payment order. In particular,
                you acknowledge that processing instruments from or payable in a
                sanctioned country may result in longer processing times. We are not
                responsible for these delays or instances of non-payment.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    4.4.
                </Box>{" "}
                If you give us a payment instruction for an electronic funds transfer
                (domestic or international) ("transfer instruction"), we can rely only
                upon the identifying number of the payee's account, the payee's bank, or
                any intermediary bank, as instructed, even if this information
                identifies an individual or bank other than the one you have specified
                in your transfer instruction. We will not be liable in the event of an
                error in the information entered.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                5. Cancellation of Instructions
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    5.1.
                </Box>{" "}
                Cosmonyx considers all transfer instructions issued by you as final once
                processed.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    5.2.
                </Box>{" "}
                Should you wish to halt a payment, Cosmonyx allows for the request of a
                stop payment on certain transactions. Requests for stop payments must be
                submitted in writing clearly detailing the information necessary to
                identify the specific transaction. While Cosmonyx will make every effort
                to accommodate stop payment requests, we cannot guarantee the cessation
                of the transaction and shall not be held liable for any failure to stop
                any payments.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    5.3.
                </Box>{" "}
                It is not possible for Cosmonyx to stop transactions that have already
                been completed or are in the process of being executed. Similarly,
                reversing a stop payment request cannot be done for transactions that
                have been declined or returned.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    5.4.
                </Box>{" "}
                Once Cosmonyx receives a transfer instruction, it is typically
                irrevocable. Upon your request, Cosmonyx may, under certain conditions and
                where feasible, attempt to recall the funds. However, the return of the
                funds cannot be guaranteed. Should funds be returned in a different
                currency than the one used for the account, Cosmonyx will credit the
                account using the current spot exchange rate determined by us at the
                time of receipt.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    5.5.
                </Box>{" "}
                In the case of international transfers, fees may be imposed by
                intermediary financial institutions involved in the processing of the
                transaction, which may be chargeable to you. Cosmonyx does not accept
                responsibility for any such fees or charges levied by other
                institutions.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                6. Currency
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.1.
                </Box>{" "}
                Our banking services include specific cut-off times for the processing
                of payment instructions, which are determined by the type of account and
                the currency involved. The cut-off times for submitting payment
                instructions are mentioned on Annex B.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.2.
                </Box>{" "}
                When submitting payment instructions that require currency conversion,
                it's important to understand that exchange rates can fluctuate
                significantly. The exchange rate applied to your transaction will be
                determined at the time we execute the payment, which may differ from the
                rate at the time you submitted the instructions. Cosmonyx does not accept
                liability for losses or discrepancies caused by exchange rate
                fluctuations. By initiating a transaction, you acknowledge and accept
                the risk of such fluctuations.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.3.
                </Box>{" "}
                We may, at our discretion, accept payments or process payment
                instructions in currencies other than the account's designated currency.
                For transactions involving currency conversion, we apply the exchange
                rate prevailing at the time of the transaction, unless a specific rate
                has been agreed upon. Cosmonyx is not liable for losses resulting from
                exchange rate fluctuations.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.4.
                </Box>{" "}
                A foreign exchange contract between you and Cosmonyx is a binding
                agreement to exchange specified amounts of different currencies at an
                agreed rate, for settlement on a predetermined date. Confirmation of the
                contract terms will be sent via email. Discrepancies must be reported
                immediately; however, the absence of confirmation does not invalidate
                the contract.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.5.
                </Box>{" "}
                Please be aware that the foreign exchange market can be highly volatile.
                Once a contract is established, it cannot be modified or cancelled due
                to rate fluctuations or any other reasons. Cosmonyx bears no liability for
                losses resulting from such changes.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.6.
                </Box>{" "}
                We reserve the right to refuse contract requests without explanation,
                and we are not liable for any direct or indirect losses resulting from
                such refusals.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.7.
                </Box>{" "}
                We are not liable for losses due to late payments caused by late receipt
                of funds. It is your responsibility to ensure timely payment and provide
                accurate payment instructions. Cosmonyx is not responsible for losses
                resulting from delayed or incorrect instructions.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.8.
                </Box>{" "}
                You must ensure the accuracy of the payment instructions you provide.
                Inaccurate instructions can lead to transaction delays or errors. We are
                not liable for losses caused by incorrect instructions from customers.
                Please verify all details before submission.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    6.9.
                </Box>{" "}
                Should an incorrect or duplicate transaction occur due to faulty
                instructions, we will endeavor to rectify or reverse the transaction.
                However, the recovery of funds cannot be guaranteed, particularly if the
                transaction has been completed. Any fees incurred in attempting to
                reverse a transaction may be charged to the customer.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                7. Review of Statements
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    7.1.
                </Box>{" "}
                You can download transaction reports from our online portal at any time.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    7.2.
                </Box>{" "}
                You must review all debit and credit entries shown on the bank
                statement. If you believe your transaction report contains errors or
                irregular entries, you must notify us within 10 calendar days of the
                proceeding month i.e., if you notice a discrepancy on your transactions
                in January, you must notify us by no later than 10 February to allow us
                to rectify/investigate any errors. After this 10 day period (of the
                proceeding month) the entries and balance on your transaction report
                will be deemed accurate and final, and you will have no recourse against
                us in this respect, even in the event of fault or negligence on our
                part.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    7.3.
                </Box>{" "}
                You must implement the controls and necessary measures to avoid losses
                resulting from fraud, fault, negligence, errors, or omissions on the
                part of your representatives, authorized users, employees, or
                mandataries or agents. We will not be liable for any such losses. You
                further acknowledge that we do not verify signatures on transfer
                instructions issued by you and that we do not take steps to prevent
                losses that may result from fraud, fault, negligence, errors, or
                omissions on the part of your representatives, employees, or mandataries
                or agents.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    7.4.
                </Box>{" "}
                In all cases, our liability is limited to the amount of the debit that
                should not have appeared on the bank statement or, as the case may be,
                the credit that should have appeared on the bank statement.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    7.5.
                </Box>{" "}
                To limit losses, you must report to us any irregular entries that you
                notice when accessing your account via our online banking services.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                8. Electronic Communications
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    8.1.
                </Box>{" "}
                You agree that any instructions communicated by electronic means that
                appear to come from you (including instructions received through digital
                channels) will be deemed to be duly authorized by you and binding on
                you. Communication "by electronic means" refers to any electronic or
                digital means of communication which we authorize from time to time. You
                authorize us to act on the electronic communications and signatures sent
                by you or on your behalf and give effect to them. You also agree to
                receive electronic communications from us in connection with the
                management of your account and use of our services. If your physical or
                electronic signature is transmitted to us by electronic means, such
                transmission will have the same effect as the delivery of a signed copy
                of the original document.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    8.2.
                </Box>{" "}
                We reserve the right to require that electronic communications be
                transmitted using technology that is acceptable to us. We may require
                additional verification of the sender's identity before acting upon a
                payment instruction sent by electronic means.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    8.3.
                </Box>{" "}
                We assume no liability for the actions, acts, or omissions of any
                connection service provider or for any problems with the software that
                you use.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                9. Notice and Consent to the Electronic Delivery of Documents
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    9.1.
                </Box>{" "}
                To send you notices and documents, we will use the most recent contact
                information in your file. You must ensure that the information you
                provide to us is accurate. We can rely on the information that we have
                on file for you until you notify us of a change.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    9.2.
                </Box>{" "}
                If you have requested to receive your account statement electronically,
                you consent to our provision of all documents and communications by
                electronic means. You designate email and the messaging feature of our
                online banking services as the designated information system for the
                transmission and receipt of notices, documents, and other information.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    9.3.
                </Box>{" "}
                You must check your email regularly to find out if we have sent you any
                messages or documents. The statements, notices, and other documents sent
                to the messaging feature of our online banking services are accessible
                for future reference. If you wish to retain a copy of a document, you
                need to print or download it.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    9.4.
                </Box>{" "}
                You may at any time withdraw your consent to the transmission of
                documents and communications to the designated information system. You
                are responsible for informing us of any changes to your preferences and
                contact information in connection with the designated information
                system.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                10. Early Account Closure
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    10.1.
                </Box>{" "}
                The Account Holder agrees to maintain the Account for a minimum period
                of six (6) months from the date of Account opening ("Minimum Maintenance
                Period").
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    10.2.
                </Box>{" "}
                Should the Account Holder elect to close the Account prior to the
                expiration of the Minimum Maintenance Period, the Account Holder shall
                be liable to pay an early closure fee of fifty (50) units of the
                applicable currency (GBP, EUR, or USD) ("Early Closure Fee").
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    10.3.
                </Box>{" "}
                The Early Closure Fee is non-negotiable and shall apply under all
                circumstances without exception. The imposition of this fee is not
                subject to waiver, regardless of the reason provided for the early
                closure request.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    10.4.
                </Box>{" "}
                The Early Closure Fee shall be automatically deducted from the Account
                balance at the time of Account closure. In the event that the Account
                balance is insufficient to cover the Early Closure Fee, the Account
                Holder shall be obligated to deposit sufficient funds to cover the
                shortfall prior to the processing of the Account closure.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                11. Dormant Accounts and Unused Services
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    11.1.
                </Box>{" "}
                If no transactions are initiated by you, the customer, for a period of
                two consecutive months, we will consider the account inactive. Internal
                or system-generated transactions will not be considered for this
                purpose. We may close the account with 7 days' notice unless you
                reactivate it by making a customer-initiated transaction or
                communicating with us during the notice period.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                12. Consent
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    12.1.
                </Box>{" "}
                Each transfer instruction carried out using our online banking services
                has the same legal effect as if it had been made according to
                instructions written on paper and signed by you.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    12.2.
                </Box>{" "}
                We are not liable if you fail to validate any instructions submitted to
                us on a daily basis and within the required time frame, even in the
                absence of notification from us.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                13. Account Transactions
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    13.1.
                </Box>{" "}
                You acknowledge that there may be a delay between the execution of a
                transaction and the time it is posted to the account.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    13.2.
                </Box>{" "}
                Transactions carried out remotely will be credited to or debited from
                your account in accordance with the instructions of the administrator or
                authorized user. The transaction record produced when a service is used
                will confirm their instructions. We will make corrections to the account
                in the event of inaccuracies or errors.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                14. Protection of Access
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    14.1.
                </Box>{" "}
                We will provide you with an initial password to access online banking
                services, which you must change when you first use the service. You are
                solely responsible for any losses you may suffer in the context of the
                use of online banking if you are negligent in the protection of your
                identifier, password, and authentication information. You must notify us
                immediately if your password or user code is no longer confidential and
                secret or if you suspect that someone knows your password or user code.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    14.2.
                </Box>{" "}
                Any transactions carried out remotely, in particular with your
                identifier or any other authentication information, are deemed to be
                made under your responsibility.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                15. Use of the Card
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    15.1.
                </Box>{" "}
                Any card we issue to you to access online banking services remains our
                property. The card may not be transferred to a third party and must be
                returned to us at our request, for example, if we ask you to do so
                because you are in breach of any terms and conditions under this
                agreement. You acknowledge that the card is issued for your business and
                is not intended to be used for the benefit of any other person. We may
                refuse any transaction to protect our respective interests. You must
                notify us immediately if the card is lost or stolen.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    15.2.
                </Box>{" "}
                Some cards may have a feature supporting contactless transactions
                without an authenticator. You may ask us to disable this feature, but
                until you ask us to do so, you have the same responsibilities for
                transactions made with the card as if you were using a card with an
                authenticator.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                16. Amendments and Termination
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    16.1.
                </Box>{" "}
                We may amend this agreement at any time, subject to a prior notice of at
                least 30 days. The amendment will be deemed to have been accepted by you
                if you continue to use the account or service following the notice
                period.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    16.2.
                </Box>{" "}
                We may make changes to any of the services and related user guides and
                will give you reasonable notice of any changes that affect your
                obligations.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    16.3.
                </Box>{" "}
                This agreement and the enrollment in any service may be terminated by
                either you or us at any time by means of a written notice at least 30
                days prior to the date of termination or as otherwise agreed by the
                parties. Termination of this agreement will automatically result in the
                termination of all services provided to you by us.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    16.4.
                </Box>{" "}
                We may also suspend, limit, or terminate any service in whole or in part
                at any time without notice in certain circumstances including regulatory
                requirements or security concerns.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    16.5.
                </Box>{" "}
                In the event of losses resulting from fraudulent or unauthorized
                transactions on an account, we reserve the right to request the closure
                and replacement of the account with a new account.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                17. Limitation of Liability
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    17.1.
                </Box>{" "}
                We, our shareholders, employees, partners, or other associated persons
                shall not be liable to you, whether in contract, tort, or otherwise, for
                any direct, indirect, or consequential losses, costs, liabilities, and
                expenses incurred by you, other than intentionally or willfully.
                Limitations of our liability shall not be applied if such limitations
                are prohibited by applicable law.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    17.2.
                </Box>{" "}
                We do not guarantee the uninterrupted operation of our system. Our
                system operation may be influenced by many factors beyond our control.
                We shall make all efforts to secure an uninterrupted system operation.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    17.3.
                </Box>{" "}
                We may occasionally suspend the operation of our system to carry out
                maintenance, updates, and for other similar reasons.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    17.4.
                </Box>{" "}
                We will not be liable for any losses or damages resulting from actions,
                negligence, or omissions on your part or of any third party, incorrect
                data provided by you, or force majeure events.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    17.5.
                </Box>{" "}
                In no event will we be liable for indirect, punitive, special, exemplary
                or consequential damages or damages for loss of profits.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                18. Funds Protection
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    18.1.
                </Box>{" "}
                Your funds are held in segregated accounts in accordance with relevant
                legislation and will receive protection under the law of the relevant
                jurisdiction in the event that we become insolvent. If we become
                insolvent, your electronic money funds will be ring-fenced from claims
                made by any other creditors.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                19. No Advice
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    19.1.
                </Box>{" "}
                The information, communications, and explanations that we provide from
                time to time regarding our products and services should not be construed
                as legal or tax advice or recommendations. Unless expressly stated
                otherwise, we make no warranty as to the expected results of our
                products or services.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                20. Prohibited Actions
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.
                </Box>{" "}
                The Customer is prohibited from:
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 1, ml: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.1.
                </Box>{" "}
                Providing materially false, misleading, or incorrect information.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 1, ml: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.2.
                </Box>{" "}
                Refusing to provide material information requested by us.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 1, ml: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.3.
                </Box>{" "}
                Transferring and/or receiving funds acquired through illegal means.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 1, ml: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.4.
                </Box>{" "}
                Refusing to reasonably cooperate with us in the investigation of
                violations.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 1, ml: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.5.
                </Box>{" "}
                Taking deliberate actions that could result in malfunctions of our
                system, damage or destruction of information.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 1, ml: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.6.
                </Box>{" "}
                Organizing illegal gambling, trading of guns, drugs, prescription
                medicine, steroids, pornographic production, unlicensed lotteries,
                illegal trading of software, or other products or services prohibited by
                law.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 1, ml: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.7.
                </Box>{" "}
                Providing services that are prohibited by laws or conflict with public
                order and/or good morals.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, ml: 3, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    20.1.8.
                </Box>{" "}
                Engaging in any other illegal actions related to the provision of this
                Agreement.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                21. Data Protection
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    21.1.
                </Box>{" "}
                We prioritize privacy and adhere to strict confidentiality rules
                regarding both current and former customers. We take all reasonable
                measures to securely protect any data provided by our customers in
                compliance with applicable laws.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    21.2.
                </Box>{" "}
                We implement appropriate security, technical, and organizational
                measures to prevent unauthorized or unlawful processing of personal
                data, as well as accidental loss, destruction, or damage to such data.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    21.3.
                </Box>{" "}
                The customer is responsible for complying with applicable laws
                regulating personal data protection matters, including but not limited
                to GDPR regulations.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                22. Use and Disclosure of Information
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    22.1.
                </Box>{" "}
                We may ask you to provide personal information about your
                representatives, persons connected with your organization, and other
                individuals. Our collection, use, or disclosure of such personal
                information will be in accordance with our Privacy Policy.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    22.2.
                </Box>{" "}
                Our policy summarizes your options and rights and explains how to manage
                your consents. For example, you may choose not to consent to the use of
                your personal information for marketing or advertising purposes.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                23. Dispute Resolution
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    23.1.
                </Box>{" "}
                Any request, question, complaint, or problem related to a document or
                the products and services obtained from a third party with whom you do
                business must be resolved directly with the third party involved. We
                will not be liable for any failure by such third party.
            </Typography>

            <Typography
                sx={{ fontWeight: 700, mb: 2, mt: 3, color: "grayscale.500" }}
            >
                24. Pricing of Services
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    24.1.
                </Box>{" "}
                You agree to pay all applicable fees for account maintenance and
                services as outlined in our current Fee Schedule, including but not
                limited to transaction fees, processing charges, maintenance fees,
                foreign exchange spreads, card fees, payment processing fees, and any
                penalties or charges arising from your use of our services.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    24.2.
                </Box>{" "}
                We may modify our fee structure from time to time. Any fee changes will
                be communicated to you at least thirty (30) days in advance through
                written notice via email, account notifications, or other communication
                methods we deem appropriate.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    24.3.
                </Box>{" "}
                By accepting these terms, you hereby provide your express consent and
                irrevocable authorization for us to automatically deduct, withdraw, or
                set-off any and all charges, fees, costs, penalties, and amounts owing
                to us from any electronic money balance or funds held in your
                account(s).
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    24.4.
                </Box>{" "}
                We may exercise our right to automatic deduction immediately upon any
                charges becoming due, without prior notice to you.
            </Typography>
            <Typography
                variant="body2"
                sx={{ mb: 2, color: "grayscale.500", lineHeight: 1.6 }}
            >
                <Box component="span" sx={{ fontWeight: 600 }}>
                    24.5.
                </Box>{" "}
                Any fees due at the time of onboarding, including account opening,
                setup, or initial maintenance fees, must be paid in full before account
                activation.
            </Typography>

            <Typography
                sx={{
                    fontWeight: 700,
                    color: "grayscale.500",
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                Annex A - Pricing of Services
            </Typography>

            {signatureInfo && (
                <Box sx={{ mt: 1, pt: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "flex-start", mb: 2 }}>
                        <Checkbox
                            checked={true}
                            disabled
                            sx={{
                                padding: 0,
                                mr: 1.5,
                                color: "secondary.800",
                                "&.Mui-checked": {
                                    color: "secondary.800",
                                },
                                "&.Mui-disabled": {
                                    color: "secondary.800",
                                },
                            }}
                        />
                        <Typography
                            variant="body2"
                            sx={{ color: "grayscale.500", lineHeight: 1.6 }}
                        >
                            I hereby acknowledge and agree to all the terms, conditions, and
                            statements outlined above.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="body2" sx={{ color: "grayscale.500" }}>
                            <Box component="span" sx={{ fontWeight: 600 }}>
                                Status:
                            </Box>{" "}
                            <Box
                                component="span"
                                sx={{
                                    color: signatureInfo.status.toLowerCase().includes("signed")
                                        ? "success.main"
                                        : "warning.main",
                                    fontWeight: 600,
                                }}
                            >
                                {signatureInfo.status}
                            </Box>
                        </Typography>
                        <Typography variant="body2" sx={{ color: "grayscale.500" }}>
                            <Box component="span" sx={{ fontWeight: 600 }}>
                                IP Address:
                            </Box>{" "}
                            {signatureInfo.ipAddress}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "grayscale.500" }}>
                            <Box component="span" sx={{ fontWeight: 600 }}>
                                IP Location:
                            </Box>{" "}
                            {signatureInfo.ipLocation}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "grayscale.500" }}>
                            <Box component="span" sx={{ fontWeight: 600 }}>
                                Device Id:
                            </Box>{" "}
                            {signatureInfo.deviceId}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "grayscale.500" }}>
                            <Box component="span" sx={{ fontWeight: 600 }}>
                                Date/Time:
                            </Box>{" "}
                            {signatureInfo.signedDateTime}
                        </Typography>
                        <Box sx={{ mt: 12 }}></Box>
                    </Box>
                </Box>
            )}
        </Box>
    );
}
