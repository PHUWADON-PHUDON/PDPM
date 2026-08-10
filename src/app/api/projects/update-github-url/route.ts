import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import { touchProject } from "@/features/project/lib/touchProject";
import userId from "@/lib/utils/userId";

export async function PATCH(
    request: Request,
) {
    try{
        const body = await request.json();
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const project = await prisma.project.findUnique({
            where: {id: body.projectId}
        });

        if (!project) {
            return NextResponse.json({ error: "Not found" }, { status: 404 });
        }

        if (project.userId !== user_id) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        const updateGithubUrl = await prisma.project.update({
            where: {id: body.projectId},
            data: {
                githubUrl: body.url
            },
        });

        await touchProject(project.id);

        return NextResponse.json({ githubUrl: updateGithubUrl }, { status: 200 });
    }
    catch(err) {
        console.error("Update Github URL Error:", err)
        return NextResponse.json(
            { error: "Update Github URL Error" },
            { status: 500 }
        );
    }
}