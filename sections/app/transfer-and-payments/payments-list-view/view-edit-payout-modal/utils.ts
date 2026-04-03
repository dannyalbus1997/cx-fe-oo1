import type { ServiceProviderListResponse } from "@root/services/app/service-provider/service-provider-api";
export const buildTransferMethodOptions = (serviceProviderData?: ServiceProviderListResponse) => {
    const allMethods = (serviceProviderData?.data ?? [])
        .flatMap(provider => provider.payments ?? [])
        .flatMap(payment => payment.paymentMethods ?? [])
        .filter(method => method?.name && method?.id);

    const nameToIdsMap = allMethods.reduce((map, method) => {
        const ids = map.get(method.name) ?? [];
        if (!ids.includes(method.id)) {
            map.set(method.name, [...ids, method.id]);
        }
        return map;
    }, new Map<string, string[]>());

    return Array.from(nameToIdsMap.entries())
        .filter(([, ids]) => ids.length > 0)
        .map(([name, ids]) => ({
            _id: ids[0],
            label: name,
            allIds: ids,
        }))
        .sort((a, b) => a.label.localeCompare(b.label));
};
export const findTransferMethodOption = (
    scheduler: any,
    transferMethodOptions: Array<{ _id: string; label: string; allIds?: string[] }>
) => {
    const transferMethodName = scheduler?.transferMethodName;
    let option = transferMethodName
        ? transferMethodOptions.find(opt => opt.label === transferMethodName) || null
        : null;

    if (!option && scheduler?.paymentDetails?.transferMethodId) {
        const transferMethodId = String(scheduler.paymentDetails.transferMethodId).trim();
        option = transferMethodOptions.find(opt =>
            opt._id === transferMethodId || opt.allIds?.includes(transferMethodId)
        ) || null;
    }

    return option;
};
export const amountToString = (amount?: number | string | null | undefined): string => {
    if (amount == null) return "";
    return typeof amount === "number" ? String(amount) : amount;
};
