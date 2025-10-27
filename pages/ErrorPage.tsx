import '@/output.css'
import {Button} from "@nextui-org/react";
import {NextUIProvider} from "@nextui-org/react";

const ErrorPage = () => {

    return (
        <NextUIProvider>
            <div className={"flex justify-center items-center w-screen h-screen bg-unimar-blue p-10 overflow-hidden"}>
                <div className={"flex w-11/12 h-full rounded-xl bg-white"}>
                    <div className={"flex w-5/12 justify-center items-center"}>
                        <div className={"w-10/12"}>
                            <p className={"text-center justify-center items-center"}>
                                <span className={"text-red-700 text-4xl font-bold"}> Error de Módulo </span> <br/> <br/>
                                <span className={"text-xl"}>Informe al departamento de sistemas a través del correo institucional</span>
                                <br/> <br/>
                                <Button color={"primary"}>Regresar </Button>
                            </p>
                        </div>
                    </div>
                    <div className={"flex w-7/12 justify-center items-center p-2"}>
                        <img src={"/maintenance_img.JPG"} alt={"image"} className={"w-full h-full rounded-xl"}
                             style={{objectFit: "cover", filter: "brightness(0.6)"}}/>
                    </div>
                </div>
            </div>
        </NextUIProvider>
    )
}

export default ErrorPage