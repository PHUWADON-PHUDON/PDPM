import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import { touchProject } from "@/features/project/lib/touchProject";
import userId from "@/lib/utils/userId";

export async function POST(
    request: Request
) {
    try{
        const body = await request.json();
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const task = await prisma.task.findUnique({
            where: { id: body.taskId },
            include: { project: true },
        });

        if (!task) {
            return NextResponse.json({ error: "Not found" }, { status: 404 });
        }

        if (task.project.userId !== user_id) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const addSubTask = await prisma.subTask.create({
            data: {
                taskId: body.taskId,
                name: body.name
            },
        });

        await touchProject(task.projectId);

        return NextResponse.json({ task: addSubTask }, { status: 201 });
    }
    catch(err) {
        console.error("Add Sub Task Error:", err)
        return NextResponse.json(
            { error: "Add Sub Task Error" },
            { status: 500 }
        );
    }
}