import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import { touchProject } from "@/features/project/lib/touchProject";
import userId from "@/lib/utils/userId";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try{
        const { id } = await params;
        const body = await request.json();
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const task = await prisma.task.findUnique({
            where: { id },
            include: { project: true },
        });

        if (!task) {
            return NextResponse.json({ error: "Not found" }, { status: 404 });
        }

        if (task.project.userId !== user_id) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const updatedTask = await prisma.task.update({
            where: { id },
            data: {
                ...(body.name !== undefined && { name: body.name }),
                ...(body.status !== undefined && { status: body.status }),
            },
        });

        await touchProject(task.projectId);

        return NextResponse.json({ task: updatedTask }, { status: 200 });
    }
    catch(err) {
        console.error("Update Task Error:", err)
        return NextResponse.json(
            { error: "Update Task Error" },
            { status: 500 }
        );
    }
}