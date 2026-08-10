import { ButtonType } from "@/types/constants";

interface PropsType {
    name: string;
    onclick?: () => void;
    type?: ButtonType
    className?: string;
}

export default function Button({
    name,
    onclick,
    type = ButtonType.BUTTON,
    className
}:PropsType) {
    return(
        <div>
            <button 
                onClick={onclick} 
                type={type}
                className={`bg-white text-background-2 rounded-[4px] w-full cursor-pointer p-[2px_10px] ${className || ""}`}
            >
                {name}
            </button>
        </div>
    );
}