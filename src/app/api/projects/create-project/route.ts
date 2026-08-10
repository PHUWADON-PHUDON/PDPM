import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import userId from "@/lib/utils/userId";

export async function POST() {
    try{
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const countProject = await prisma.project.count({
                where: {userId: user_id},
            }
        );
        const newCount = countProject + 1;

        const createProject = await prisma.project.create({
            data: {
                userId: user_id,
                name: "New Project " + newCount
            },
            select: {
                id: true,
                name: true,
                updatedAt: true
            }
        });

        return NextResponse.json({ createProject }, { status: 201 });
    }
    catch(error) {
        console.error("Create Project Error:", error)
        return NextResponse.json(
            { error: "เกิดข้อผิดพลาด กรุณาลองใหม่" },
            { status: 500 }
        );
    }
}