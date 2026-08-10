import { axiosCore } from "@/lib/configs/axiosCore";
import { AddprojectType } from "../types/projectType";
import { TaskWithSubTasksType, SubTaskType } from "../types/projectType";

export const projectService = {
    createProject: () => {
        return axiosCore.post(`/api/projects/create-project`, {}, {timeout: 120000});
    },
    getProject: (projectId: string) => {
        return axiosCore.get(`/api/projects/get-project/${projectId}`, {timeout: 120000});
    },
    getProjectsList: () => {
        return axiosCore.get(`/api/projects/get-projects-list`, {timeout: 120000});
    },
    addTask: (request: AddprojectType) => {
        return axiosCore.post(`/api/projects/add-task`, request, {timeout: 120000});
    },
    getTasksList: (projectId: string) => {
        return axiosCore.get(`/api/projects/get-tasks-list/${projectId}`, {timeout: 120000});
    },
    updateTask: (taskId: string, request: Partial<TaskWithSubTasksType>) => {
        return axiosCore.patch(`/api/projects/update-task/${taskId}`, request, {timeout: 120000});
    },
    addSubTask: (request: {taskId: string, name: string}) => {
        return axiosCore.post(`/api/projects/add-sub-task`, request, {timeout: 120000});
    },
    updateSubTask: (taskId: string, subTaskId: string, request: Partial<SubTaskType>) => {
        return axiosCore.patch(`/api/projects/update-sub-task/${taskId}/${subTaskId}`, request, {timeout: 120000});
    },
    deleteTask: (taskId: string) => {
        return axiosCore.delete(`/api/projects/delete-task/${taskId}`, {timeout: 120000});
    },
    deleteSubTask: (taskId: string ,subTaskId: string) => {
        return axiosCore.delete(`/api/projects/delete-sub-task/${taskId}/${subTaskId}`, {timeout: 120000});
    },
    updateProjectName: (request: {projectId: string, name: string}) => {
        return axiosCore.patch(`/api/projects/update-project-name`, request, {timeout: 120000});
    },
    updateGithubUrl: (request: {projectId: string, url: string}) => {
        return axiosCore.patch(`/api/projects/update-github-url`, request, {timeout: 120000});
    },
    deleteProject: (projectId: string) => {
        return axiosCore.delete(`/api/projects/delete-project/${projectId}`, {timeout: 120000});
    }
}