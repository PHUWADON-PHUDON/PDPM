import LoginPage from "./LoginPage";

export default function page() {
    return(
        <div className="h-[100%] flex flex-col justify-center items-center">
            <h1 className="text-[40px] font-bold mb-2">PDPM LOGIN</h1>
            <LoginPage/>
        </div>
    );
}