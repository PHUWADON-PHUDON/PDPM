"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { projectService } from "@/features/project/services/projectService";
import Load from "@/components/common/Load";

export default function Home() {
  const [isLoad, setIsLoad] = useState(true);
  const route = useRouter();

  const loadProjectView = async () => {
    const projectId = localStorage.getItem("projecViewId") || "";

    if (projectId !== "") {
      try{
        setIsLoad(true);
        const response = await projectService.getProject(projectId);
        
        if (response.data.findProject) {
          route.replace(`/project/${projectId}`);
        }
        else {
          setIsLoad(false);
        }
      }
      catch(err) {
        setIsLoad(false);
      }
    }
    else {
      setIsLoad(false);
    }
  }

  useEffect(() => {
    loadProjectView();
  }, []);

  return (
    <div className="h-full flex justify-center items-center">
      {isLoad ? 
        <div className="flex justify-center">
          <Load/>
        </div>
        :
        <p className="text-[30px] text-white/40 font-bold">Create your project.</p>
      }
    </div>
  );
}
