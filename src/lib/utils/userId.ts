import { auth } from "../configs/auth"; 

export default async function userId() {
  const session = await auth();

  return session?.user?.id ?? null;
}