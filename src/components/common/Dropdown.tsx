import { TaskStatus } from "@/lib/generated/prisma/enums";

interface PropsType {
    value?: string;
    list?: {label: string, value: string}[];
    onChange?: (e: string) => void;
}

export default function Dropdown({ value, list, onChange }:PropsType) {
    return(
        <div>
            <select
                defaultValue={value}
                className="text-[13px] focus:outline-none border border-white/40 w-full rounded-[4px] p-[2px_5px]"
                onChange={(e) => onChange?.(e.target.value)}
                style={
                    value === TaskStatus.TODO ? {backgroundColor: "gray"}:
                    value === TaskStatus.SUCCESS ? {backgroundColor: "green"}:
                    value === TaskStatus.INREVIEW ? {backgroundColor: "tomato"}:
                    value === TaskStatus.INPROGRESS ? {backgroundColor: "purple"}:{}
                }
            >
                {list?.map((item, i) => (
                    <option key={i} value={item.value} className="bg-background-2 px-[5px]">{item.label}</option>
                ))}
            </select>
        </div>
    );
}