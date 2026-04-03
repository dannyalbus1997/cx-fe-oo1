export const modifiedResponse = (response: any) => {
  if (!response) return [];
  if (Array.isArray(response)) return response;
  return [response];
};
