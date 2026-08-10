import RegisterPage from "./RegisterPage";

export default function Page() {
    return(
        <div className="h-[100%] flex flex-col justify-center items-center">
            <h1 className="text-[40px] font-bold mb-2">PDPM REGISTER</h1>
            <RegisterPage/>
        </div>
    );
}