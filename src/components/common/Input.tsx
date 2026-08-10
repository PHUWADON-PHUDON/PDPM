"use client";
import { useState } from "react";
import { InputType } from "@/types/constants";
import EyeOffIcon from "../icons/EyeOffIcon";
import EyeIcon from "../icons/EyeIcon";

interface PropsType {
    placeholder: string;
    type?: InputType;
    value: string;
    onChange?: (value: string) => void;
    errMes?: string;
}

export default function Input({
    placeholder,
    type = InputType.TEXT,
    value,
    onChange,
    errMes
}:PropsType) {
    const [isEyeOpen, setIsEyeOpen] = useState(false);

    return(
        <div>
            <div>
                <p className="text-red-500 text-[12px] text-right h-[18px]">{errMes}</p>
                <div className="bg-background-2 w-full px-[10px] py-[4px] rounded-[4px] flex items-center">
                    <input 
                        value={value}
                        onChange={(e) => onChange?.(e.target.value.replace(/\s/g, ""))}
                        type={
                            InputType.PASSWORD === type ?
                                isEyeOpen ? InputType.TEXT:InputType.PASSWORD
                                :
                                type
                        } 
                        placeholder={placeholder} 
                        className="focus:outline-none w-full pr-[10px]"
                    />
                    {type === InputType.PASSWORD &&
                        <div onClick={() => setIsEyeOpen(!isEyeOpen)} className="cursor-pointer">
                            {isEyeOpen ? 
                                <EyeIcon/>
                                :
                                <EyeOffIcon/>
                            }
                        </div>
                    }
                </div>
            </div>
        </div>
    );
}