"use client";
import { useState, Dispatch, SetStateAction, useRef } from "react";
import { TaskWithSubTasksType, SubTaskType } from "@/features/project/types/projectType";
import { statusOption } from "../lib/options";
import { TaskStatus } from "@/lib/generated/prisma/enums";
import { projectService } from "../services/projectService";
import { formatDate } from "@/lib/utils/formatDate";
import { useSelector } from "@tanstack/react-store";
import { projectStore, setProjectId, setProjectReActiveStore, setProjectNameStore } from "../store/updateProjectStore";
import Dropdown from "@/components/common/Dropdown";
import ChevronRight from "@/components/icons/ChevronRight";
import Button from "@/components/common/Button";
import Trash from "@/components/icons/Trash";

interface PropsType {
    tasksList: TaskWithSubTasksType[];
    setTasksList: Dispatch<SetStateAction<TaskWithSubTasksType[]>>;
}

export default function Task({ tasksList, setTasksList }:PropsType) {
    const [openItemId, setOpenItemId] = useState<string | null>("");
    const [inputSubTask, setInputSubTask] = useState("");
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const debounceTimer2 = useRef<NodeJS.Timeout | null>(null);
    const reActive = useSelector(projectStore, (state) => state.reActive);

    const updateTask = (taskId: string, updates: Partial<TaskWithSubTasksType> = {}, projectId?: string) => {
        setTasksList((prev: TaskWithSubTasksType[]) =>
            prev.map((task: TaskWithSubTasksType) =>
                task.id === taskId ? { ...task, ...updates } : task
            )
        );
        setProjectId(projectId || "");
        setProjectReActiveStore(!reActive);
        setProjectNameStore("");

        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout( async () => {
            try{
                const response = await projectService.updateTask(taskId, updates);
            }
            catch(err) {
                //
            }
        }, 500);
    }

    const updateSubTask = (taskId: string, subTaskId: string, updates: Partial<SubTaskType>, projectId?: string) => {
        setTasksList((prev) =>
            prev.map((task) =>
                task.id === taskId
                    ? {
                          ...task,
                          subTasks: task.subTasks.map((sub) =>
                              sub.id === subTaskId ? { ...sub, ...updates } : sub
                          ),
                      }
                    : task
            )
        );
        setProjectId(projectId || "");
        setProjectReActiveStore(!reActive);
        setProjectNameStore("");

        if (debounceTimer2.current) clearTimeout(debounceTimer2.current);
        debounceTimer2.current = setTimeout( async () => {
            try{
                const response = await projectService.updateSubTask(taskId, subTaskId, updates);
            }
            catch(err) {
                //
            }
        }, 500);
    };

    const addSubTask = async (taskId: string, projectId?: string) => {
        try{
            if (inputSubTask === "") return;
            const response = await projectService.addSubTask({taskId: taskId, name: inputSubTask});
            const newSubTask = response.data?.task;
           
            setTasksList((prev) =>
                prev.map((task) =>
                    task.id === taskId
                        ? { ...task, subTasks: [...task.subTasks, newSubTask] }
                        : task
                )
            );
            setProjectId(projectId || "");
            setProjectReActiveStore(!reActive);
            setProjectNameStore("");

            setInputSubTask("");
        }
        catch(err) {
            //
        }
    }

    const deleteTask = async (taskId: string, projectId?: string) => {
        setTasksList((prev) => prev.filter((item) => item.id !== taskId));
        setProjectId(projectId || "");
        setProjectReActiveStore(!reActive);
        setProjectNameStore("");

        try{
            await projectService.deleteTask(taskId);
        }
        catch(err) {
            //
        }
    }

    const deleteSubTask = async (taskId: string, subTaskId: string, projectId?: string) => {
        setTasksList((prev) => prev.map((task) =>
            task.id === taskId
                ? { ...task, subTasks: task.subTasks.filter((subTask) => subTask.id !== subTaskId) }
                : task
        ));
        setProjectId(projectId || "");
        setProjectReActiveStore(!reActive);
        setProjectNameStore("");

        try{
            await projectService.deleteSubTask(taskId, subTaskId);
        }
        catch(err) {
            //
        }
    }

    const successSubTaskPercent = (task: TaskWithSubTasksType) => {
        const findSuccess = task.subTasks.filter((item) => item.status === TaskStatus.SUCCESS);
        const countSuccess = findSuccess.length;
        const findPercent = isNaN((countSuccess / task.subTasks.length) * 100) ? 0:(countSuccess / task.subTasks.length) * 100;
        
        return(parseInt(findPercent.toFixed(0)));
    }
    
    return(
        <div className="w-full">
            {tasksList.map((item,i) => {
                const isActive = openItemId === item.id;
                return(
                    <div key={i} className="mb-2 p-[10px_5px] rounded-[6px] border border-white/40 cursor-pointer hover:bg-background-2">
                        <div className="grid grid-cols-[0.2fr_3fr_1fr_1fr_1fr_0.2fr]">
                            <div 
                                onClick={() => setOpenItemId(openItemId === item.id ? null:item.id)} 
                                className="px-[5px] text-center border-r border-white/40 flex justify-center items-center"
                            >
                                <div className={`transition-all duration-200 ease-out ${isActive ? "rotate-90":"rotate-0"}`}>
                                    <ChevronRight/>
                                </div>
                            </div>
                            <div className="px-[5px] whitespace-nowrap text-ellipsis overflow-hidden border-r border-white/40">
                                <input 
                                    type="text" 
                                    value={item.name} 
                                    className="focus:outline-none w-full"
                                    onChange={(e) => updateTask(item.id, {name: e.target.value}, item.projectId)}
                                />
                            </div>
                            <div className="px-[5px] border-r border-white/40 flex items-center justify-center">
                                {item.subTasks.length > 0 ? 
                                    <div className="mt-[8px] border border-white/40 w-full h-[5px]  overflow-hidden">
                                        <span style={{width: `${successSubTaskPercent(item)}%`}} className="bg-white block h-full transition-all duration-500 ease-out"></span>
                                    </div>
                                    :
                                    <p className="text-[12px]">No Subtask.</p>
                                }
                            </div>
                            <div className="px-[5px] text-center border-r border-white/40">{formatDate(item.createdAt)}</div>
                            <div className="px-[5px] text-center border-r border-white/40">
                                <Dropdown onChange={(newStatus) => updateTask(item.id, {status: newStatus as TaskStatus}, item.projectId)} value={item.status} list={statusOption}/>
                            </div>
                            <button onClick={() => deleteTask(item.id, item.projectId)} type="button" className="px-[5px] flex justify-center items-center"><Trash/></button>
                        </div>
                        <div className={`grid transition-all duration-200 ease-out grid-rows-[0fr] ${
                                isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                        >
                            <div className="overflow-hidden">
                                <p className="mt-3 pt-2 border-t border-white/20 pl-[30px] text-[14px] mt-2 text-white/40">Sub Task</p>
                                <div className="flex items-center gap-2 mt-1 mb-2">
                                    <input 
                                        value={inputSubTask}
                                        type="text" 
                                        className="ml-[30px] p-[2px_4px] rounded-[4px] focus:outline-none border border-white/20 w-full text-[14px]"
                                        placeholder="Sub Task"
                                        onChange={(e) => setInputSubTask(e.target.value)}
                                    />
                                    <Button className="h-[26px]" onclick={() => addSubTask(item.id, item.projectId)} name="Add"/>
                                </div>
                                {item.subTasks.map((item2,i) => {
                                    
                                    return(
                                        <div key={i} className="grid grid-cols-[0.2fr_3fr_1fr_1fr_0.2fr] mb-1.5">
                                            <div className="mt-1 px-[5px] text-center border-r border-white/40 text-[15px] text-white/40">{i + 1    }</div>
                                            <div className="pl-[20px] px-[5px] whitespace-nowrap text-ellipsis overflow-hidden border-white/40">
                                                <input 
                                                    type="text" 
                                                    value={item2.name} 
                                                    className="focus:outline-none w-full text-[15px]"
                                                    onChange={(e) => updateSubTask(item.id, item2.id, {name: e.target.value}, item.projectId)}
                                                />
                                            </div>
                                            <div className="px-[5px] text-[15px] text-center border-white/40">{formatDate(item2.createdAt)}</div>
                                            <div className="px-[5px] text-center border-white/40">
                                                <Dropdown onChange={(newStatus) => updateSubTask(item.id, item2.id, {status: newStatus as TaskStatus}, item.projectId)} value={item2.status} list={statusOption}/>
                                            </div>
                                            <button onClick={() => deleteSubTask(item.id, item2.id, item.projectId)} type="button" className="px-[5px] flex justify-center items-center"><Trash/></button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}