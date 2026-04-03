export const formatAgreementDateTime = (isoDate?: string | null) => {
  if (!isoDate) return "—";
  try {
    const d = new Date(isoDate);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    const hours = d.getHours();
    const mins = String(d.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const h = hours % 12 || 12;
    return `${day}-${month}-${year} ${h}:${mins} ${ampm}`;
  } catch {
    return isoDate;
  }
};

export const AGREEMENT_CHECKBOX_LABEL =
  "I have acknowledged and agree to all the terms, conditions and statements outlined above.";

export type AgreementContext = {
  date?: string;
  companyName?: string;
  customerName?: string;
  customerAddress?: string;
};

export const AGREEMENT_SECTIONS = [
  {
    heading: "1. Authority to Open Accounts and Share KYC Information",
    subHeadings: [
      "1.1. You acknowledge and agree that Syncom Ltd has the authority to open accounts on behalf of the Customer with relevant banking partners for the purpose of providing banking services outlined in this Agreement. Furthermore, you authorize Syncom Ltd to share Know Your Customer (KYC) information and any other relevant documentation with said banking partners as necessary for the establishment and operation of such accounts.",
    ],
  },
  {
    heading: "2. Use of Services",
    subHeadings: [
      "2.1. To use our services, you must meet the eligibility criteria, provide us with the information requested, and complete any documents required by us. Nothing in this agreement should be interpreted as an obligation on our part to offer a service.",
      "2.2. You must use each service in accordance with the applicable terms and conditions and for legitimate and lawful purposes. It is prohibited to use a service in an unusual or improper manner, including for activities that are fraudulent, unlawful, or dishonest, that we deem unsatisfactory, that are defamatory, or that might jeopardize the security, integrity, or efficiency of our services or third-party services.",
      "2.3. We may monitor how you use a service. While monitoring a service, we may notify a regulatory authority and provide such authority with information, and we have no liability in that respect.",
    ],
  },
  {
    heading: "3. Access and Responsibility",
    subHeadings: [
      "3.1. Your personal account is intended for your exclusive use. You should not share access credentials or authorize others to use your account on your behalf. It is crucial to maintain the confidentiality of your account information, including passwords, PINs, and any other security measures we provide to ensure the security of your account.",
      "3.2. We will not be responsible for any transactions processed or actions taken by any individual who accesses your account with or without your authorization. It is your responsibility to safeguard the access to your account to prevent unauthorized transactions and potential financial loss.",
    ],
  },
  {
    heading: "4. Deposits & Payments",
    subHeadings: [
      "4.1. We reserve the right to reject certain deposits to your account. In particular, we may reject a deposit if the deposit does not comply with applicable laws and standards or is in a currency other than the currency of the account.",
      "4.2. You are responsible for complying with the legal and regulatory provisions that apply to you and your transfer instructions. You warrant that the transfer instruction you issue do not directly or indirectly violate the applicable laws and regulations (including economic sanctions). You also acknowledge that it is strictly prohibited to include malicious content in any message or file accompanying a payment instruction. We may suspend or refuse to process any instrument or payment instruction, without incurring liability, if we have grounds to doubt the lawfulness or compliance of the payment.",
      "4.3. Domestic or foreign regulations (including regulations on currency exchange control in effect in certain countries), the rules set by financial institutions, and other events beyond our control may result in a delay, hold, or failure to execute a payment order. In particular, you acknowledge that processing instruments from or payable in a sanctioned country may result in longer processing times. We are not responsible for these delays or instances of non-payment.",
      "4.4. If you give us a payment instruction for an electronic funds transfer (domestic or international) (\"transfer instruction\"), we can rely only upon the identifying number of the payee's account, the payee's bank, or any intermediary bank, as instructed, even if this information identifies an individual or bank other than the one you have specified in your transfer instruction. We will not be liable in the event of an error in the information entered.",
    ],
  },
  {
    heading: "5. Cancellation of Instructions",
    subHeadings: [
      "5.1. Syncom considers all transfer instructions issued by you as final once processed.",
      "5.2. Should you wish to halt a payment, Syncom allows for the request of a stop payment on certain transactions. Requests for stop payments must be submitted in writing clearly detailing the information necessary to identify the specific transaction. While Syncom will make every effort to accommodate stop payment requests, we cannot guarantee the cessation of the transaction and shall not be held liable for any failure to stop any payments.",
      "5.3. It is not possible for Syncom to stop transactions that have already been completed or are in the process of being executed. Similarly, reversing a stop payment request cannot be done for transactions that have been declined or returned.",
      "5.4. Once Syncom receives a transfer instruction, it is typically irrevocable. Upon your request, Syncom may, under certain conditions and where feasible, attempt to recall the funds. However, the return of the funds cannot be guaranteed. Should funds be returned in a different currency than the one used for the account, Syncom will credit the account using the current spot exchange rate determined by us at the time of receipt.",
      "5.5. In the case of international transfers, fees may be imposed by intermediary financial institutions involved in the processing of the transaction, which may be chargeable to you. Syncom does not accept responsibility for any such fees or charges levied by other institutions.",
    ],
  },
  {
    heading: "6. Currency",
    subHeadings: [
      "6.1. Our banking services include specific cut-off times for the processing of payment instructions, which are determined by the type of account and the currency involved. The cut-off times for submitting payment instructions are mentioned on Annex B.",
      "6.2. When submitting payment instructions that require currency conversion, it's important to understand that exchange rates can fluctuate significantly. The exchange rate applied to your transaction will be determined at the time we execute the payment, which may differ from the rate at the time you submitted the instructions. Syncom does not accept liability for losses or discrepancies caused by exchange rate fluctuations. By initiating a transaction, you acknowledge and accept the risk of such fluctuations.",
      "6.3. We may, at our discretion, accept payments or process payment instructions in currencies other than the account's designated currency. For transactions involving currency conversion, we apply the exchange rate prevailing at the time of the transaction, unless a specific rate has been agreed upon. Syncom is not liable for losses resulting from exchange rate fluctuations.",
      "6.4. A foreign exchange contract between you and Syncom is a binding agreement to exchange specified amounts of different currencies at an agreed rate, for settlement on a predetermined date. Confirmation of the contract terms will be sent via email. Discrepancies must be reported immediately; however, the absence of confirmation does not invalidate the contract.",
      "6.5. Please be aware that the foreign exchange market can be highly volatile. Once a contract is established, it cannot be modified or cancelled due to rate fluctuations or any other reasons. Syncom bears no liability for losses resulting from such changes.",
      "6.6. We reserve the right to refuse contract requests without explanation, and we are not liable for any direct or indirect losses resulting from such refusals.",
      "6.7. We are not liable for losses due to late payments caused by late receipt of funds. It is your responsibility to ensure timely payment and provide accurate payment instructions. Syncom is not responsible for losses resulting from delayed or incorrect instructions.",
      "6.8. You must ensure the accuracy of the payment instructions you provide. Inaccurate instructions can lead to transaction delays or errors. We are not liable for losses caused by incorrect instructions from customers. Please verify all details before submission.",
      "6.9. Should an incorrect or duplicate transaction occur due to faulty instructions, we will endeavor to rectify or reverse the transaction. However, the recovery of funds cannot be guaranteed, particularly if the transaction has been completed. Any fees incurred in attempting to reverse a transaction may be charged to the customer.",
    ],
  },
  {
    heading: "7. Review of Statements",
    subHeadings: [
      "7.1. You can download transaction reports from our online portal at any time.",
      "7.2. You must review all debit and credit entries shown on the bank statement. If you believe your transaction report contains errors or irregular entries, you must notify us within 10 calendar days of the proceeding month i.e., if you notice a discrepancy on your transactions in January, you must notify us by no later than 10 February to allow us to rectify/investigate any errors. After this 10 day period (of the proceeding month) the entries and balance on your transaction report will be deemed accurate and final, and you will have no recourse against us in this respect, even in the event of fault or negligence on our part.",
      "7.3. You must implement the controls and necessary measures to avoid losses resulting from fraud, fault, negligence, errors, or omissions on the part of your representatives, authorized users, employees, or mandataries or agents. We will not be liable for any such losses. You further acknowledge that we do not verify signatures on transfer instructions issued by you and that we do not take steps to prevent losses that may result from fraud, fault, negligence, errors, or omissions on the part of your representatives, employees, or mandataries or agents.",
      "7.4. In all cases, our liability is limited to the amount of the debit that should not have appeared on the bank statement or, as the case may be, the credit that should have appeared on the bank statement.",
      "7.5. To limit losses, you must report to us any irregular entries that you notice when accessing your account via our online banking services.",
    ],
  },
  {
    heading: "8. Electronic Communications",
    subHeadings: [
      "8.1. You agree that any instructions communicated by electronic means that appear to come from you (including instructions received through digital channels) will be deemed to be duly authorized by you and binding on you. Communication \"by electronic means\" refers to any electronic or digital means of communication which we authorize from time to time. You authorize us to act on the electronic communications and signatures sent by you or on your behalf and give effect to them. You also agree to receive electronic communications from us in connection with the management of your account and use of our services. If your physical or electronic signature is transmitted to us by electronic means, such transmission will have the same effect as the delivery of a signed copy of the original document.",
      "8.2. We reserve the right to require that electronic communications be transmitted using technology that is acceptable to us. We may require additional verification of the sender's identity before acting upon a payment instruction sent by electronic means.",
      "8.3. We assume no liability for the actions, acts, or omissions of any connection service provider or for any problems with the software that you use.",
    ],
  },
  {
    heading: "9. Notice and Consent to the Electronic Delivery of Documents",
    subHeadings: [
      "9.1. To send you notices and documents, we will use the most recent contact information in your file. You must ensure that the information you provide to us is accurate. We can rely on the information that we have on file for you until you notify us of a change.",
      "9.2. If you have requested to receive your account statement electronically, you consent to our provision of all documents and communications by electronic means. You designate email and the messaging feature of our online banking services as the designated information system for the transmission and receipt of notices, documents, and other information such as: account statements; alerts and inquiries related to card use, fraud, and security; requests for access to information under applicable laws; regulatory notices, including changes to fees; communications regarding collection activities; communications related to claims or court proceedings; alerts or instructions regarding services; acknowledgements of receipt of documents.",
      "9.3. You must check your email regularly to find out if we have sent you any messages or documents. The statements, notices, and other documents sent to the messaging feature of our online banking services are accessible for future reference. If you wish to retain a copy of a document, you need to print or download it.",
      "9.4. You may at any time withdraw your consent to the transmission of documents and communications to the designated information system. You are responsible for informing us of any changes to your preferences and contact information in connection with the designated information system. You can do this by changing your preferences on the online banking platform. You acknowledge that there may be a delay between the time you withdraw your consent or request a change and the time it is effective and reflected in our systems. You may also choose to receive alerts by email or other types of mobile electronic notification that we may use to inform you of the release of documents, send information relevant to the use of a service or notify you of an activity related to a service. While we make reasonable efforts to send timely and accurate alerts, we do not guarantee the delivery or accuracy of such alerts.",
    ],
  },
  {
    heading: "10. Early Account Closure",
    subHeadings: [
      "10.1. The Account Holder agrees to maintain the Account for a minimum period of six (6) months from the date of Account opening (\"Minimum Maintenance Period\").",
      "10.2. Should the Account Holder elect to close the Account prior to the expiration of the Minimum Maintenance Period, the Account Holder shall be liable to pay an early closure fee of fifty (50) units of the applicable currency (GBP, EUR, or USD) (\"Early Closure Fee\").",
      "10.3. The Early Closure Fee is non-negotiable and shall apply under all circumstances without exception. The imposition of this fee is not subject to waiver, regardless of the reason provided for the early closure request.",
      "10.4. The Early Closure Fee shall be automatically deducted from the Account balance at the time of Account closure. In the event that the Account balance is insufficient to cover the Early Closure Fee, the Account Holder shall be obligated to deposit sufficient funds to cover the shortfall prior to the processing of the Account closure.",
    ],
  },
  {
    heading: "11. Dormant Accounts and Unused Services",
    subHeadings: [
      "11.1. If no transactions are initiated by you, the customer, for a period of two consecutive months, we will consider the account inactive. Internal or system-generated transactions will not be considered for this purpose. We may close the account with 7 days' notice unless you reactivate it by making a customer-initiated transaction or communicating with us during the notice period. Dormancy notices will be sent to the email address we have on record.",
    ],
  },
  {
    heading: "12. Consent",
    subHeadings: [
      "12.1. Each transfer instruction carried out using our online banking services has the same legal effect as if it had been made according to instructions written on paper and signed by you.",
      "12.2. We are not liable if you fail to validate any instructions submitted to us on a daily basis and within the required time frame, even in the absence of notification from us."
    ],
  },
  {
    heading: "13. Account Transactions",
    subHeadings: [
      "13.1. You acknowledge that there may be a delay between the execution of a transaction and the time it is posted to the account.",
      "13.2. Transactions carried out remotely will be credited to or debited from your account in accordance with the instructions of the administrator or authorized user. The transaction record produced when a service is used will confirm their instructions. We will make corrections to the account in the event of inaccuracies or errors."
    ],
  },
  {
    heading: "14. Protection of Access",
    subHeadings: [
      "14.1. We will provide you with an initial password to access online banking services, which you must change when you first use the service. You are solely responsible for any losses you may suffer in the context of the use of online banking if you are negligent in the protection of your identifier, password, and authentication information. You must notify us immediately if your password or user code is no longer confidential and secret or if you suspect that someone knows your password or user code.",
      "14.2. Any transactions carried out remotely, in particular with your identifier or any other authentication information, are deemed to be made under your responsibility."
    ],
  },
  {
    heading: "15. Use of the Card",
    subHeadings: [
      "15.1. Any card we issue to you to access online banking services remains our property. The card may not be transferred to a third party and must be returned to us at our request, for example, if we ask you to do so because you are in breach of any terms and conditions under this agreement. You acknowledge that the card is issued for your business and is not intended to be used for the benefit of any other person. We may refuse any transaction to protect our respective interests. You must notify us immediately if the card is lost or stolen. If you fail to notify us promptly, you acknowledge that you may incur losses in your account.",
      "15.2. Some cards may have a feature supporting contactless transactions without an authenticator. You may ask us to disable this feature, but until you ask us to do so, you have the same responsibilities for transactions made with the card as if you were using a card with an authenticator."
    ],
  },
  {
    heading: "16. Amendments and Termination",
    subHeadings: [
      "16.1. We may amend this agreement at any time, subject to a prior notice of at least 30 days. The amendment will be deemed to have been accepted by you if you continue to use the account or service following the notice period.",
      "16.2. We may make changes to any of the services and related user guides and will give you reasonable notice of any changes that affect your obligations.",
      "16.3. This agreement and the enrollment in any service may be terminated by either you or us at any time by means of a written notice at least 30 days prior to the date of termination or as otherwise agreed by the parties.",
      "16.4. We may also suspend, limit, or terminate any service in whole or in part at any time without notice in certain circumstances including regulatory requirements, violation of laws, security concerns, insolvency, or adverse financial changes."
    ],
  },
  {
    heading: "17. Limitation of Liability",
    subHeadings: [
      "17.1. We, our shareholders, employees, partners, or other associated persons shall not be liable to you for any direct, indirect, or consequential losses unless caused intentionally or willfully.",
      "17.2. Our liability is limited to taking necessary steps to ensure that the services comply with industry security standards.",
      "17.3. We do not guarantee uninterrupted operation of our system and shall not be liable for consequences originating from system disruptions beyond our control.",
      "17.4. We may suspend system operation for maintenance, updates, or similar reasons with prior notice.",
      "17.5. We will not be liable for losses resulting from customer negligence, incorrect data provided by the customer, or force majeure events.",
      "17.6. In no event will we be liable for indirect, punitive, or consequential damages including loss of profits.",
      "17.7. Except in cases of gross negligence or willful misconduct, you agree to indemnify us for damages arising from your use of the account or services.",
      "17.8. We are liable for losses resulting from unauthorized transactions after a card or access credential has been reported lost or stolen."
    ],
  },
  {
    heading: "18. Funds Protection",
    subHeadings: [
      "18.1. Your funds are held in segregated accounts in accordance with relevant legislation and will receive protection under the law of the relevant jurisdiction if we become insolvent."
    ],
  },
  {
    heading: "19. No Advice",
    subHeadings: [
      "19.1. The information, communications, and explanations that we provide regarding our products and services should not be construed as legal or tax advice. You should rely on your own advisors before using our services."
    ],
  },
  {
    heading: "20. Prohibited Actions",
    subHeadings: [
      "20.1. Providing materially false or misleading information.",
      "20.2. Refusing to provide material information requested by us.",
      "20.3. Transferring or receiving funds acquired through illegal means.",
      "20.4. Refusing to cooperate with investigations of violations.",
      "20.5. Taking actions that could cause damage to systems or information.",
      "20.6. Engaging in illegal gambling, trading of weapons, drugs, pornography, or other prohibited services.",
      "20.7. Providing services that conflict with public order or good morals.",
      "20.8. Engaging in any other illegal actions related to this agreement."
    ],
  },
  {
    heading: "21. Data Protection",
    subHeadings: [
      "21.1. We prioritize privacy and adhere to strict confidentiality rules regarding customer data.",
      "21.2. We implement security and technical measures to prevent unauthorized processing or loss of personal data.",
      "21.3. In case of unauthorized access or data loss, we will notify customers and take necessary mitigation steps.",
      "21.4. Personal data will only be disclosed to authorized personnel or as required by law.",
      "21.5. Customer data may be transferred to entities involved in executing transactions.",
      "21.6. Personal information and transaction history will be stored as required by law even after account closure.",
      "21.7. Anonymized customer data may be used for analytics and internal business purposes.",
      "21.8. Customers are responsible for complying with applicable data protection laws."
    ],
  },
  {
    heading: "22. Use and Disclosure of Information",
    subHeadings: [
      "22.1. We may request personal information about representatives or individuals associated with your organization.",
      "22.2. Our Privacy Policy explains how to manage consent and personal data usage.",
      "22.3. We may request non-public commercial information about your business to determine eligibility for services."
    ],
  },
  {
    heading: "23. Dispute Resolution",
    subHeadings: [
      "23.1. Any disputes related to products or services obtained from third parties must be resolved directly with those third parties."
    ],
  },
  {
    heading: "24. Pricing of Services",
    subHeadings: [
      "24.1. You agree to pay all applicable fees for account maintenance and services as outlined in our Fee Schedule.",
      "24.2. We may modify fees with at least 30 days notice.",
      "24.3. You authorize us to automatically deduct charges and fees from your account balances.",
      "24.4. Deductions may be made immediately once charges become due.",
      "24.5. If insufficient funds are available, we may partially deduct, suspend services, or apply additional charges.",
      "24.6. We reserve the right of set-off against balances held on your behalf.",
      "24.7. Failure to maintain funds for two consecutive months may result in account suspension or closure.",
      "24.8. Payment obligations survive account termination until all charges are fully settled."
    ],
  }
] as const;

export const getIntro = (ctx: AgreementContext) => {
  const date = ctx.date ?? "—";
  const companyName = ctx.companyName ?? "Syncom Ltd";
  const customerName = ctx.customerName ?? "—";
  const customerAddress = ctx.customerAddress ?? "—";
  return `This PERSONAL BANKING SERVICES AGREEMENT, along with any attachments, schedules, and exhibits attached hereto (collectively, the "Agreement"), is made on ${date}, between,
${companyName}, a registered Money Services Business (MSB) in Canada with entity registration number BC1406436 and license number M23579425 (hereinafter referred to as "Syncom" "we" or "us"),
and
${customerName} with registered address ${customerAddress}, (hereinafter referred to as "customer" or "you").
This Agreement governs the Customer's request and consent to electronically access their accounts at Syncom through the Online Banking Services (the "Service"). Syncom and the Customer hereby agree as follows:

PERSONAL BANKING SERVICES AGREEMENT

BY SIGNING THE BELOW AGREEMENT AND CLICKING "I ACCEPT", "I AGREE", "PROCEED", OR "CONTINUE", AS APPLICABLE ON THE WEBSITE, OR BY USING ANY OF Syncom' ONLINE BANKING SERVICES (AS DESCRIBED HEREIN), YOU AGREE TO BE BOUND BY AND FULLY COMPLY WITH EACH AND EVERY PROVISION OF THIS ONLINE BANKING SERVICES AGREEMENT.

Also, by accepting this Agreement, you represent and warrant that as an individual, you have the legal capacity to agree to and be bound by these terms.

If you do not agree to the terms of this Agreement, or if you do not have the legal capacity to enter into contracts, you must not sign this document and refrain from using the services.

This AGREEMENT outlines the terms and conditions under which you may use Syncom Personal Online Banking Services. These terms and conditions supplement any that apply to the personal accounts you hold with us and any other services provided to you by us. You are also required to adhere to all of our instructions, procedures, and policies related to the use of personal Online Banking Services.`;
};

export const getAgreementContent = (context: AgreementContext): string => {
  const intro = getIntro(context);
  const sectionsText = AGREEMENT_SECTIONS.flatMap((s) => [
    s.heading,
    ...s.subHeadings,
  ]).join("\n\n");
  return `${intro}\n\n${sectionsText}`;
};
