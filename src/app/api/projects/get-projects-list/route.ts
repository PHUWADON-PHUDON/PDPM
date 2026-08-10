import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import userId from "@/lib/utils/userId";

export async function GET() {
    try{
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const projectsList = await prisma.project.findMany({
            where: { userId: user_id },
            orderBy: { updatedAt: "desc" },
            select: {
                id: true,
                name: true,
                updatedAt: true
            }
        });

        return NextResponse.json({ projectsList }, { status: 200 });
    }
    catch(err) {
        console.error("Get Projects List Error:", err)
        return NextResponse.json(
            { error: "Get Projects List Error" },
            { status: 500 }
        );
    }
}