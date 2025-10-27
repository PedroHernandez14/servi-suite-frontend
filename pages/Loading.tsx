import "@/output.css"
import Image from 'next/image'
import {useContext} from "react";
import {AuthContext} from "../context/AuthProvider";
import { useRouter } from 'next/navigation';

const Loading = () => {

    return (
        <div className={"flex justify-center items-center w-screen h-screen"}>
            <div className={"flex flex-col justify-center items-center"}>
                <div className={"flex justify-center items-center w-full -mt-5"}>
                    <Image src={"/logo.png"} alt={"Logo"} width={"125"} height={"125"}/>
                    <p className={"text-5xl font-bold"}
                       style={{fontSize: '96px', marginLeft: '1.75rem', color: '#0E4E99'}}>SERVI SUITE</p>
                </div>
                <div className={"flex justify-center items-center w-full my-4"}>
                    <Image className={"animate-spin"} src={"/spinner.png"} alt={"spinner"} width={"56"} height={"56"}/>
                </div>
                <div className={"flex justify-center items-center full"}>
                    <p className={"flex flex-col items-center justify-center font-light text-2xl"}> Verificando Permisos... <br/> <span className={"text-lg font-light"}> Por favor espere </span>
                    </p>
                </div>
            </div>
        </div>
    )
}
export default Loading