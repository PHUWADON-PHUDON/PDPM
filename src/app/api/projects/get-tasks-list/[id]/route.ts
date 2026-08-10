import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import userId from "@/lib/utils/userId";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try{
        const { id } = await params;
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const findTasks = await prisma.task.findMany({
            where: { projectId: id },
            include: { subTasks: true }
        });

        return NextResponse.json({ findTasks }, { status: 200 });
    }
    catch(err) {
        console.error("Get Tasks List Error:", err)
        return NextResponse.json(
            { error: "Get Tasks List Error" },
            { status: 500 }
        );
    }
}