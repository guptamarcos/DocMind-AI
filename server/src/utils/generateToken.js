import jwt from "jsonwebtoken";

export default async function generateAuthToken(userId) {
  const jwtToken = await jwt.sign(
    { userId : userId},
    process.env.TOKEN_SECRET,
    { expiresIn: "1d" },
  );

  return jwtToken;
}
