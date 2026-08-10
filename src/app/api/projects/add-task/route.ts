import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import { touchProject } from "@/features/project/lib/touchProject";
import userId from "@/lib/utils/userId";

export async function POST(request: Request) {
    try{
        const body = await request.json();
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const addTask = await prisma.task.create({
            data: {
                projectId: body.projectId,
                name: body.taskName
            }
        });

        await touchProject(addTask.projectId);

        return NextResponse.json({ addTask }, { status: 201 });
    }
    catch(err) {
        console.error("Add Task Error:", err)
        return NextResponse.json(
            { error: "Add Task Error" },
            { status: 500 }
        );
    }
}