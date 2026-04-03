import { API_MESSAGES } from "../constants";

export const getFirstItemFromArray = (value: any) => {
  return Array.isArray(value)
    ? value?.[0]
    : (value ?? API_MESSAGES?.SOMETHING_WENT_WRONG);
};

export const swapArrayElementsImmutable = (
  array: any[] = [],
  firstIndex: number = 0,
  secondIndex: number = 0,
) => {
  const newArray = [...array];
  [newArray[firstIndex], newArray[secondIndex]] = [
    newArray[secondIndex],
    newArray[firstIndex],
  ];
  return newArray;
};

export const getDuplicates = (
  firstArray: any[] = [],
  secondArray: any[] = [],
): any[] => {
  const secondSet = new Set(secondArray);
  return firstArray.filter((item) => secondSet.has(item));
};
