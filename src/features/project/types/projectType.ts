import { Prisma } from "@/lib/generated/prisma/client";

export type ProjectsListType = {
    id: string;
    name: string;
    updatedAt: Date;
}

export type ProjectWithTasksType = Prisma.ProjectGetPayload<{
  omit: { userId: true };
  include: {
    tasks: {
      include: { subTasks: true };
    };
  };
}>;

export type TaskWithSubTasksType = Prisma.TaskGetPayload<{
  include: { subTasks: true };
}>;

export type SubTaskType = Prisma.SubTaskGetPayload<{}>;

export type AddprojectType = {
    taskName: string;
    projectId: string;
}