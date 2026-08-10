import { NextResponse } from "next/server"
import { prisma } from "@/lib/configs/prisma"
import userId from "@/lib/utils/userId";

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try{
        const { id } = await params;
        const user_id = await userId();
        if (!user_id) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const project = await prisma.project.findUnique({
            where: { id }
        });

        if (!project) {
            return NextResponse.json({ error: "Not found" }, { status: 404 });
        }

        if (project.userId !== user_id) {
            return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }

        await prisma.project.delete({
            where: { id },
        });

        return NextResponse.json({ success: true }, { status: 200 });
    }
    catch(err) {
        console.error("Delete Project Error:", err)
        return NextResponse.json(
            { error: "Delete Project Error" },
            { status: 500 }
        );
    }
}