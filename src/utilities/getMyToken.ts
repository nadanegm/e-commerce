import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export default async function getMyToken() {
  try{
      let decodedToken = (await cookies()).get(`next-auth.session-token`)?.value || (await cookies()).get(`_Secure-next-auth.session-token`)?.value;

  if(decodedToken){
    return null
  }

  let token = await decode({
    token: decodedToken,
    secret: process.env.NEXTAUTH_SECRET!,
  });
  console.log("cart", token);

  return token?.token;
  } catch{
    return null
  }

}
