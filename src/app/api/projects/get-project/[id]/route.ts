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

        const findProject = await prisma.project.findUnique({
            where: { id: id, userId: user_id },
            include: {
                tasks: {
                    include: { subTasks: true }
                }
            }
        });
        
        return NextResponse.json({ findProject }, { status: 200 });
    }
    catch(err) {
        console.error("Get Project Error:", err)
        return NextResponse.json(
            { error: "Get Project Error" },
            { status: 500 }
        );
    }
}