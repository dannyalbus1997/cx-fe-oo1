## Company Information – Data Flow & Behaviour Guide

### 1. Overview

Company Information tab ka data **2 sources** se aata hai:

- **Backend (Get Company API)** → `companyInfo`
- **Sumsub** → `sumsubData.data` (hook me `companyInformationSumsubData`)

Ye dono data `useApplicationDetails` hook ke andar merge hote hain, aur tab UI (`CompanyInformationTab`) me dikhte hain.

---

### 2. Hook entry point

- Hook: `useApplicationDetails(sumsubData, sumsubRunKey?)`
- Call hota hai file `application-review.tsx` me:
  - `sumsubData`, `sumsubRunKey` aate hain `useApplicationReview` se.

**Important props:**

- `sumsubData` → Sumsub API se fetched applicant data.
- `sumsubRunKey` → Har baar "Get Sumsub Data" button successful run ke baad +1 hota hai.

---

### 3. State & flags (Company Information ke liye)

Hook ke andar Company Information part ke liye yeh main states use ho rahe hain:

- `isCompanyInformationEditMode: boolean`
  - `true` → form editable (user edit kar sakta hai)
  - `false` → form read-only

- `ignoreExistingSumsubForCompany: boolean`
  - **false (default)**: Sumsub data, agar available ho, backend ko override kar sakta hai.
  - **true**: Sumsub snapshot ignore hoga; sirf backend data form me use hoga.

- `companyInformationSumsubData = sumsubData?.data`
  - Sumsub response ke andar jo main data object hai, use yahan store kiya gaya hai.

- `lastAppliedSumsubRunKeyRef: Ref<number | undefined>`
  - Yeh track karta hai ki last baar kaunsa `sumsubRunKey` apply hua tha.

---

### 4. Behaviour timeline (exact flow)

Ye woh behaviour hai jo humne design kiya hai:

1. **Start (page load)**  
   - Backend se `companyInfo` fetch hota hai.  
   - `sumsubData` abhi `undefined` hai.  
   - Result: **sirf backend data form me show hota hai**.

2. **User "Get Sumsub Data" button click karta hai**  
   - Parent hook (`useApplicationReview`) me:
     - `getSumsubData(applicantId)` call hota hai.
     - Success ke baad: `setSumsubRunKey(prev => prev + 1)`.
   - Child hook (`useApplicationDetails`) me:
     - `sumsubRunKey` change detect hota hai:
       - `lastAppliedSumsubRunKeyRef.current` se compare karke
       - Naya run milte hi: `setIgnoreExistingSumsubForCompany(false)`
   - Ab `useEffect` merge ke time:
     - `effectiveSumsubSource = companyInformationSumsubData` (kyunki ignore flag false hai)
     - Sumsub mapping + merge hota hai.
   - Result: **Sumsub values backend values ko override karke form me show hoti hain.**

3. **User form edit karke Save karta hai (Company Information)**  
   - `handleCompanyInformationSubmit` call hota hai.
   - Payload ban kar `updateCompanyDetailsMutation` ko jata hai.
   - Success case me:
     - `setIgnoreExistingSumsubForCompany(true)`  
       → Iska matlab: abhi ke liye **existing Sumsub snapshot ignore karo**, sirf backend ka fresh data use hoga.
     - `setIsCompanyInformationEditMode(false)` → form read-only.
   - Next `useEffect` run me:
     - `effectiveSumsubSource = null` (kyunki ignore flag true hai)
     - Merge sirf backend object se hota hai.
   - Result: **Save ke turant baad form me backend ka updated data show hota hai**, Sumsub ke values nahi.

4. **User dobara "Get Sumsub Data" button click karta hai**  
   - Parent me phir se:
     - `getSumsubData(applicantId)` success → `sumsubRunKey++`.
   - Child hook me:
     - `sumsubRunKey` naya value detect hota hai:
       - `sumsubRunKey !== lastAppliedSumsubRunKeyRef.current`
       - Fir:
         - `lastAppliedSumsubRunKeyRef.current = sumsubRunKey`
         - `setIgnoreExistingSumsubForCompany(false)` → dobara Sumsub override allow.
   - Agli merge ke waqt:
     - `effectiveSumsubSource = companyInformationSumsubData`
   - Result: **Naya Sumsub run phir se backend ko override kar sakta hai**.

Is tarah overall pattern rehta hai:

> **Start → Backend data**  
> **Button click → Sumsub override**  
> **Save → Backend prefer**  
> **Button dobara → Naya Sumsub override**

---

### 5. Merge logic (Backend + Sumsub)

Merge logic `useApplicationDetails` ke Company Information wale `useEffect` me hota hai:

1. **Backend source**  
   - `const apiCompanyFromBackend = companyInfo ?? {};`

2. **Sumsub mapping**  
   - Pehle `effectiveSumsubSource` decide hota hai:
     - Agar `ignoreExistingSumsubForCompany === true` → `null`
     - Warna → `companyInformationSumsubData`
   - Phir wo Sumsub object ko ek normalized shape me map karta hai:
     - `name`, `country`, `registeredCountry`, `email`, `phone`, `registrationNumber`, `registrationDate`, `expiryDate`, `website`, `address`, `registeredAddress`, `city`, `state`, `zip`, `taxCountry`, `taxNumber`
     - Nested:
       - `businessDetails` → `industry`, `businessDescriptions`, `purposeOfAccount`
       - `regulatoryDetails` → `countryRegulatoryAuthority`, `regulatoryLicenseNumber`, `licenseNumber`, `regulatoryAuthority`
   - `removeEmpty` helper se empty strings/null/undefined fields hata diye jate hain.

3. **Merge priority**

```ts
const apiCompany = {
  ...apiCompanyFromBackend,
  ...(hasSumsubData ? apiCompanyFromSumsub : {}),
  businessDetails: {
    ...(apiCompanyFromBackend?.businessDetails || {}),
    ...(hasSumsubData ? apiCompanyFromSumsub.businessDetails || {} : {}),
  },
  regulatoryDetails: {
    ...(apiCompanyFromBackend?.regulatoryDetails || {}),
    ...(hasSumsubData ? apiCompanyFromSumsub.regulatoryDetails || {} : {}),
  },
};
```

- Base: **backend data**
- Override: jahan jahan Sumsub me value hai, wo field backend ko replace kar deti hai.
- Nested objects `businessDetails` aur `regulatoryDetails` ke andar bhi same rule.

---

### 6. Form me final values set karna

Merge ke baad `apiCompany` se form ke fields fill hote hain:

- Simple strings: `companyName`, `incorporatedCountry`, `email`, `phone`, `website`, `fullLegalAddress`, `registeredAddress`, `registeredCity`, `registeredState`, `registeredZipPostCode`, `registeredCountry`, `industrySectors`, `businessDescriptions`, `purposeOfAccount`, `licenseNumber`, `regulatoryAuthority`, `taxNumber`, etc.
- Dates: `registrationDate`, `expiryDate` pe `toDateOrNull` apply hota hai (string → `Date | null`).
- Dropdowns:
  - `taxCountry` → `toCountryOption`
  - `countryRegulatoryAuthority`, `regulatoryLicenseNumber` → `toRegulatoryOption`

End me:

```ts
companyInformationMethods.reset(nextValues);
```

Iss se complete form `react-hook-form` ke andar new merged values ke sath reset ho jata hai.

---

### 7. Submit handlers recap

- **Submit**: `handleCompanyInformationSubmit(data)`
  - Form data ko API payload me convert karta hai.
  - Select fields ke liye `.label` ya direct string (agar already string ho).
  - `updateCompanyDetailsMutation(payload)` call.
  - Success:
    - Toast message.
    - `setIgnoreExistingSumsubForCompany(true)` → **ab iss snapshot ke liye backend ko prefer karo**.
    - `setIsCompanyInformationEditMode(false)`.

- **Cancel**: `handleCompanyInformationCancel()`
  - `companyInformationMethods.reset()` (last loaded values)
  - `isCompanyInformationEditMode = false` (read-only).

---

### 8. Summary (one line)

Company Information tab ka logic aise design hai ke **Sumsub sirf jab user chahe (button click) tab backend ko override kare**, lekin **jab user manually edit/save kare to uske baad backend ka latest data hi source of truth** rahe, jab tak Sumsub ka naya run explicitly trigger na ho.

