import { prisma } from "@/lib/configs/prisma";
import userId from "@/lib/utils/userId";
import { notFound, redirect } from "next/navigation";
import ProjectPage from "./ProjectPage";

export default async function page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const user_id = await userId();

    if (!user_id) {
        redirect("/login");
    }

    const project = await prisma.project.findUnique({
        where: { id: id, userId: user_id },
        include: { tasks: { include: { subTasks: true } } },
        omit: { userId: true }
    });

    if (!project) {
        notFound();
    }

    return(
        <div className="">
            <ProjectPage projectId={id} data={project}/>
        </div>
    );
}