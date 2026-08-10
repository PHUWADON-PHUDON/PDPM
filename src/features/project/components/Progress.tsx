"use client";
import { useState } from "react";
import { TaskWithSubTasksType } from "@/features/project/types/projectType";
import { TaskStatus } from "@/lib/generated/prisma/enums";
import NumberFlow from '@number-flow/react'

interface PropsType {
    tasksList: TaskWithSubTasksType[];
}

export default function Progress({ tasksList }:PropsType) {
    const [countSuccessStatus, setCountSuccessStatus] = useState(0);

    const successPercent = () => {
        const findSuccess = tasksList.filter((item) => item.status === TaskStatus.SUCCESS);
        const countSuccess = findSuccess.length;
        const findPercent = isNaN((countSuccess / tasksList.length) * 100) ? 0:(countSuccess / tasksList.length) * 100;
        
        return(parseInt(findPercent.toFixed(0)));
    }

    const mainStatus = () => {
        const findSuccess = tasksList.filter((item) => item.status === TaskStatus.SUCCESS);
        const countSuccess = findSuccess.length;

        if (tasksList.length === countSuccess) return("SUCCESS");
        else return("IN PROGRESS");
    }

    return(
        <div>
            <div className="flex justify-between items-end px-[10px]">
                <div className="font-bold">{mainStatus()}</div>
                <div className="text-[80px] font-bold mb-[-20px]">
                    <NumberFlow value={successPercent()} />%
                </div>
            </div>
            <div className="mt-[8px] border border-white/40 h-[20px] rounded-2xl overflow-hidden">
                <span style={{width: `${successPercent()}%`}} className="bg-white block h-full transition-all duration-500 ease-out"></span>
            </div>
        </div>
    );
}