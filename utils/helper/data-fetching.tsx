export function createOnQueryStarted(tags: any, apiInstance: any) {
  return async function onQueryStarted(
    _: any,
    {
      dispatch,
      queryFulfilled,
    }: { dispatch: any; queryFulfilled: Promise<any> },
  ) {
    try {
      await queryFulfilled;
      dispatch(apiInstance.util.invalidateTags(tags));
    } catch {}
  };
}

export function createResponseHandler(
  success: any = "blob",
  failed: any = "json",
) {
  return async (response: any) => {
    if (response.ok) {
      return await response[success]();
    }
    return await response[failed]();
  };
}
