const jwt = require("jsonwebtoken");

export const webTokenCreation = (params: any) => {
  if (!params) return;

  const token = jwt.sign(
    { ...params },
    "jackma",
    { expiresIn: "1h" }
  );

  return token;
};