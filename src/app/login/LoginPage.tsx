"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { InputType } from "@/types/constants";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Input from "@/components/common/Input";
import Button from "@/components/common/Button";
import Load from "@/components/common/Load";

export default function LoginPage() {
    const [emailValue, setEmailValue] = useState("");
    const [passwordValue, setPasswordValue] = useState("");
    const [errEmailMes, setErrEmailMes] = useState("");
    const [errPassMes, setErrPassMes] = useState("");
    const [resErr, setResErr] = useState("");
    const [isLoad, setIsLoad] = useState(false);
    const router = useRouter();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?!.*\s)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*_])[A-Za-z\d!@#$%^&*_]{8,}$/;

    const login = async () => {
        setErrEmailMes("");
        setErrPassMes("");
        setResErr("");

        if (!emailRegex.test(emailValue)) {
            setErrEmailMes("Invalid Email Pattern.");

            return;
        }

        if (!passwordRegex.test(passwordValue)) {
            setErrPassMes("Password must a - z, A - Z, 8 or more, and !@#$%^&*_");

            return;
        }

        setIsLoad(true);
        const result = await signIn("credentials", { email: emailValue, password: passwordValue, redirect: false})
        
        if (result.error) {
            setIsLoad(false)
            setResErr("Invalid Email or Password");
            return;
        }

        router.replace("/");
    }

    return(
        <div className="text-white w-full max-w-[400px] p-[20px] border border-background-2 rounded-2xl">
            <div className="flex flex-col gap-2">
                <Input 
                    value={emailValue} 
                    onChange={setEmailValue} 
                    type={InputType.EMAIL} 
                    placeholder="Email"
                    errMes={errEmailMes}
                />
                <Input 
                    value={passwordValue} 
                    onChange={setPasswordValue} 
                    type={InputType.PASSWORD} 
                    placeholder="Password"
                    errMes={errPassMes}
                />
                <p className="text-center text-white">or</p>
                <Link href={"/register"} className="text-center text-[14px] text-slate-500 hover:underline">Register</Link>
                <p className="text-[12px] text-red-500 text-center">{resErr}</p>
                <div>
                    {isLoad ? 
                        <div className="flex justify-center">
                            <Load/>
                        </div>
                        :
                        <Button name="Login" onclick={login}/>
                    }
                </div>
            </div>
        </div>
    );
}