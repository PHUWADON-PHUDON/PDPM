import { getToken } from "next-auth/jwt"
import { cookies, headers } from "next/headers"

export default async function userId() {
    const token = await getToken({
        req: {
            headers: await headers(),
            cookies: await cookies(),
        } as any,
        secret: process.env.AUTH_SECRET
    });

    return (token?.id as string) ?? null;
}