import { prisma } from "@/lib/configs/prisma";

export async function touchProject(projectId: string) {
    await prisma.project.update({
        where: { id: projectId },
        data: { updatedAt: new Date() },
    });
}