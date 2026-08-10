"use client";
import { useState, useEffect, useRef } from "react";
import { ProjectWithTasksType, TaskWithSubTasksType } from "@/features/project/types/projectType";
import { projectService } from "@/features/project/services/projectService";
import { useSelector } from "@tanstack/react-store";
import { projectStore, setProjectId, setProjectNameStore, setProjectReActiveStore } from "@/features/project/store/updateProjectStore";
import Button from "@/components/common/Button";
import Progress from "@/features/project/components/Progress";
import Task from "@/features/project/components/Task";
import Load from "@/components/common/Load";

interface PropsType {
    projectId: string;
    data: ProjectWithTasksType;
}

export default function ProjectPage({ projectId, data }:PropsType) {
    const [inputTask, setInputTask] = useState("");
    const [tasksList, setTasksList] = useState<TaskWithSubTasksType[]>([]);
    const [isLoadTask, setIsLoadTask] = useState(true);
    const [projectName, setProjectName] = useState("");
    const [inputGithubUrl, setInputGithubUrl] = useState(data.githubUrl || "");
    const [githubUrl, setGithubUrl] = useState(data.githubUrl || "");
    const [isEditGithubUrl, setIsEditGithubUrl] = useState(false);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const reActive = useSelector(projectStore, (state) => state.reActive);

    const addTask = async () => {
        try{
            if (inputTask === "") return;

            const response = await projectService.addTask({ taskName: inputTask, projectId });
            getTasksList(false);
            setInputTask("");
            setProjectId(response.data?.addTask.projectId);
            setProjectReActiveStore(!reActive);
            setProjectNameStore("");
        }
        catch(err) {
            //
        }
    }

    const getTasksList = async (loadUi = true) => {
        try{
            if (loadUi) {
                setIsLoadTask(true);
            }
            const response = await projectService.getTasksList(projectId);
            const data = response.data?.findTasks;

            setTasksList((prev) => [...data]);
            setIsLoadTask(false);
        }
        catch(err) {
            setIsLoadTask(false);
        }
    }

    const updateProjectName = async (name: string) => {
        if (name === "") return;

        setProjectName((prev) => name);
        setProjectId(data.id);
        setProjectNameStore(name);

        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout( async () => {
            try{
                const response = await projectService.updateProjectName({projectId: data.id, name: name});
            }
            catch(err) {
                //
            }
        }, 500);
    }

    const updateGithubUrl = async () => {
        if (inputGithubUrl === "") return;

        setGithubUrl((prev) => inputGithubUrl);
        setIsEditGithubUrl(false);
        setProjectId(data.id);
        setProjectReActiveStore(!reActive);
        setProjectNameStore("");

        try{
            await projectService.updateGithubUrl({projectId: data.id, url: inputGithubUrl});
        }
        catch(err) {
            //
        }
    }

    const openProject = (path: string) => {
        window.open(path, "_blank", "noopener,noreferrer");
    };

    useEffect(() => {
        if (isEditGithubUrl) {
            setInputGithubUrl(githubUrl || "");
        }
    }, [isEditGithubUrl])

    useEffect(() => {
        getTasksList();
        setProjectName(data.name);
    }, []);

    return(
        <>
            {isLoadTask ? 
                <div className="pt-50 flex justify-center">
                    <Load/>
                </div>
                :
                <div className="p-[10px_20px] h-[100dvh] flex flex-col">
                    <div>
                        <div>
                            <input 
                                onChange={(e) => updateProjectName(e.target.value)} 
                                type="text" 
                                value={projectName} 
                                className="focus:outline-none"
                            />
                        </div>
                        <div className="mt-[50px]">
                            <Progress tasksList={tasksList} />
                        </div>
                        <div className="mt-[20px] grid grid-cols-[1fr_50px] gap-2">
                            {githubUrl !== "" && !isEditGithubUrl ? 
                                <>
                                    <Button onclick={() => openProject(githubUrl)} name="Open Project"/>
                                    <Button onclick={() => setIsEditGithubUrl(!isEditGithubUrl)} name="Edit"/>
                                </>
                                :
                                <>
                                    <input 
                                        value={inputGithubUrl}
                                        type="text" 
                                        className="p-[4px_12px] rounded-[4px] focus:outline-none border border-white/20 w-full text-[14px]"
                                        placeholder="Add Github URL"
                                        onChange={(e) => setInputGithubUrl(e.target.value)}
                                    />
                                    {isEditGithubUrl && githubUrl && inputGithubUrl === "" ? 
                                        <Button onclick={() => setIsEditGithubUrl(!isEditGithubUrl)} name="×"/>
                                        :
                                        <Button onclick={() => updateGithubUrl()} name="Add"/>
                                    }
                                </>
                            }
                        </div>
                        <div className="mt-[30px] flex flex-col gap-1.5">
                            <input 
                                value={inputTask}
                                type="text" 
                                className="p-[4px_12px] rounded-[4px] focus:outline-none border border-white/20 w-full text-[14px]"
                                placeholder="Sub Task"
                                onChange={(e) => setInputTask(e.target.value)}
                            />
                            <Button onclick={addTask} name="Add Task"/>
                        </div>
                    </div>
                    <div className="mt-[30px] grow-1 overflow-y-scroll">
                        <Task tasksList={tasksList} setTasksList={setTasksList}/>
                    </div>
                </div> 
            }
        </>
    );
}