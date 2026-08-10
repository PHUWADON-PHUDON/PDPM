"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { projectService } from "@/features/project/services/projectService";
import { ProjectsListType } from "@/features/project/types/projectType";
import { usePathname } from "next/navigation";
import { useSelector } from "@tanstack/react-store";
import { projectStore, setProjectNameStore } from "@/features/project/store/updateProjectStore";
import SearchIcon from "@/components/icons/SearchIcon";
import PanelLeftIcon from "@/components/icons/PanelLeftIcon";
import CirclePlusIcon from "@/components/icons/CirclePlusIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import EllipsisVerticalIcon from "@/components/icons/EllipsisVerticalIcon";
import Load from "@/components/common/Load";

export default function layout({ children }: { children: React.ReactNode }) {
    const [projectsList, setProjectsList] = useState<ProjectsListType[]>([]);
    const [isLoadNewProject, setIsLoadNewProject] = useState(false);
    const [isLoadProjectList, setIsLoadProjectList] = useState(false);
    const [isClickEllipMenu, setIsClickEllipMenu] = useState({click: false, id: ""});
    const menuAreaRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const route = useRouter();
    const pathName = usePathname();
    const projectStoreData = useSelector(projectStore, (state) => state);

    const getProjectsList = async () => {
        try{
            setIsLoadProjectList(true);
            const response = await projectService.getProjectsList();
            const projectsList = response.data?.projectsList;

            setProjectsList((prev) => [...projectsList]);
            setIsLoadProjectList(false);
        }
        catch(err) {
            setIsLoadProjectList(false);
        }
    }

    const createProject = async () => {
        try{
            setIsLoadNewProject(true);

            const response = await projectService.createProject();
            
            setIsLoadNewProject(false);
            getProjectsList();

            route.replace(`/project/${response.data?.createProject.id}`);
        }
        catch(err) {
            setIsLoadNewProject(false);
        }
    }

    const saveProjectView = (projectId: string) => {
        localStorage.setItem("projecViewId", projectId);
    }

    useEffect(() => {
        if (projectStoreData.projectId === "") return;

        setProjectsList((prev) => {
            const targetProject = prev.find((p) => p.id === projectStoreData.projectId);

            if (!targetProject) return prev;

            const otherProjects = prev.filter((p) => p.id !== projectStoreData.projectId);
            let updatedProject = {...targetProject};

            if (projectStoreData.projectName !== "") {
                updatedProject = {
                    ...targetProject,
                    name: projectStoreData.projectName,
                };
            }

            return [updatedProject, ...otherProjects];
        });
    },[projectStoreData.projectId, projectStoreData.projectName, projectStoreData.reActive]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const currentId = isClickEllipMenu.id;
            if (!currentId) return;

            const currentRef = menuAreaRefs.current[currentId];
            if (currentRef && !currentRef.contains(e.target as Node)) {
                setIsClickEllipMenu({ click: false, id: "" });
            }
        };

        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [isClickEllipMenu.id]);

    const deleteProject = async (projectId: string) => {
        setProjectsList((prev) => prev.filter((item) => item.id !== projectId));
        setIsClickEllipMenu({click: false, id: ""});

        if (localStorage.getItem("projecViewId") === projectId) {
            route.replace("/project");
        }

        try{
            await projectService.deleteProject(projectId);
        }
        catch(err) {
            //
        }
    }

    useEffect(() => {
        getProjectsList();
    },[]);

    return(
        <div className="h-full flex">
            <div className="border-r py-[10px] pr-[10px] border-background-2 w-[250px] flex flex-col">
                <div>
                    <div className="flex justify-between items-center">
                        <h1 className="font-bold text-[18px]">PDPM</h1>
                        <div className="flex gap-2">
                            {/* <SearchIcon/> */}
                            {/* <PanelLeftIcon/> */}
                        </div>
                    </div>
                    <div>
                        {isLoadNewProject ? 
                            <div className="flex justify-center mt-6 py-[3px]">
                                <Load/>
                            </div>
                            :
                            <button type="button" onClick={() => createProject()} className="w-full flex items-center gap-2 mt-6 cursor-pointer hover:bg-background-2 py-[3px] px-[6px] rounded-[10px]">
                                <CirclePlusIcon/>
                                <p>New Project</p>
                            </button>
                        }
                    </div>
                    <div className="flex justify-between items-center gap-2 mt-3 py-[3px] px-[6px] rounded-2xl">
                        <p className="text-[14px] text-white/50">Recents</p>
                        <div className="cursor-pointer">
                            {/* <SettingsIcon color="#f8f8f680"/> */}
                        </div>
                    </div>
                </div>
                <div className="mt-[10px] grow-1 overflow-y-scroll">
                    <div>
                        {isLoadProjectList ? 
                            <div className="flex justify-center">
                                <Load/>
                            </div>
                            :
                            (projectsList.map((item,i) => {
                                const active = pathName.split("/")[2]  === item.id;

                                return(
                                    <div ref={(el) => { menuAreaRefs.current[item.id] = el; }} key={i} className="relative">
                                        <Link 
                                            onClick={() => saveProjectView(item.id)} 
                                            style={active ? {backgroundColor:"var(--background-2)"}:{}} 
                                            href={`/project/${item.id}`}
                                            className="group flex items-center justify-between text-[15px] gap-2 mb-1 cursor-pointer hover:bg-background-2 py-[3px] px-[6px] rounded-[10px]"
                                        >
                                            <p className="whitespace-nowrap text-ellipsis overflow-hidden">{item.name}</p>
                                            <div className={`
                                                opacity-0 group-hover:opacity-100 flex items-center
                                                ${isClickEllipMenu.click && isClickEllipMenu.id === item.id ? "opacity-100":""}
                                            `}>
                                                <button 
                                                    type="button" 
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setIsClickEllipMenu({click: !isClickEllipMenu.click, id: item.id})
                                                    }}
                                                    className={`
                                                        hover:bg-white/20 rounded-[2px] cursor-pointer
                                                        ${isClickEllipMenu.click && isClickEllipMenu.id === item.id ? "bg-white/20":""}
                                                    `}
                                                >
                                                    <EllipsisVerticalIcon/>
                                                </button>
                                            </div>
                                        </Link>

                                        <div className={`
                                            absolute z-100 bottom-[-45px] right-[0] w-[80%] bg-background-2 p-[5px] rounded-[10px] hidden
                                            ${isClickEllipMenu.click && isClickEllipMenu.id === item.id ? "block!":""}
                                        `}>
                                            <button onClick={() => deleteProject(item.id)} type="button" className="p-[2px_5px] rounded-[5px] text-[14px] text-red-500 hover:bg-white/20 w-full">Delete</button>
                                        </div>
                                    </div>
                                );
                            }))
                        }
                    </div>
                </div>
            </div>

            {/* content */}
            <div className="w-full h-full">
                {children}
            </div>
        </div>
    );
}