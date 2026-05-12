export const apiResponse = (
  res: any,
  message: string,
  data: any = null,
  isSuccess: boolean = true
) => {
  let statusCode = 200;

  if (!isSuccess) {
    statusCode = 400;
  }

  return res.status(statusCode).json({
    status:statusCode,
    success: isSuccess,
    message,
    ...(isSuccess && data !== null && { data }),
  });
};
