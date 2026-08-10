import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import { touchProject } from "@/features/project/lib/touchProject";
import userId from "@/lib/utils/userId";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ taskId: string; subTaskId: string }> }
) {
    try{
        const { taskId, subTaskId } = await params;
        const body = await request.json();
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const subTask = await prisma.subTask.findUnique({
            where: { id: subTaskId },
            include: { task: { include: { project: true } } },
        });

        if (!subTask) {
            return NextResponse.json({ error: "Not found" }, { status: 404 });
        }

        if (subTask.taskId !== taskId) {
            return NextResponse.json({ error: "SubTask does not belong to this Task" }, { status: 400 });
        }

        if (subTask.task.project.userId !== user_id) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const updatedSubTask = await prisma.subTask.update({
            where: { id: subTaskId },
            data: {
                ...(body.name !== undefined && { name: body.name }),
                ...(body.status !== undefined && { status: body.status }),
            },
        });

        await touchProject(subTask.task.projectId);

        return NextResponse.json({ subTask: updatedSubTask }, { status: 200 });
    }
    catch(err) {
        console.error("Update Sub Task Error:", err)
        return NextResponse.json(
            { error: "Update Sub Task Error" },
            { status: 500 }
        );
    }
}