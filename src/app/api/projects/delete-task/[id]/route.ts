import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import { touchProject } from "@/features/project/lib/touchProject";
import userId from "@/lib/utils/userId";

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try{
        const { id } = await params;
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

        await prisma.task.delete({
            where: { id },
        });

        await touchProject(task.projectId);

        return NextResponse.json({ success: true }, { status: 200 });
    }
    catch(err) {
        console.error("Delete Task Error:", err)
        return NextResponse.json(
            { error: "Delete Task Error" },
            { status: 500 }
        );
    }
}