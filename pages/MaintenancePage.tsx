import '@/output.css'
import {Button} from "@nextui-org/react";
import {NextUIProvider} from "@nextui-org/react";

const MaintenancePage = () => {

    return (
        <NextUIProvider>
            <div className={"flex justify-center items-center w-screen h-screen bg-unimar-blue p-10 overflow-hidden"}>
                <div className={"flex w-11/12 h-full bg-white rounded-xl bg-blue-100"}>
                    <div className={"flex w-5/12 justify-center items-center"}>
                        <div className={"w-10/12"}>
                            <p className={"text-center justify-center items-center"}>
                                <span className={"text-4xl font-bold"}> Módulo en Matenimiento </span> <br/> <br/>
                                <span className={"text-xl"}>Agradecemos tu paciencia y comprensión mientras trabajamos para mejorar nuestro sistema.</span>
                                <br /> <br/>
                                <Button color={"primary"}>Regresar</Button>
                            </p>
                        </div>
                    </div>
                    <div className={"flex w-7/12 justify-center items-center p-2"}>
                        <img src={"/maintenance_img.JPG"} alt={"image"} className={"w-full h-full rounded-xl"} style={{objectFit: "cover", filter: "brightness(0.8)"}} />
                    </div>
                </div>
            </div>
        </NextUIProvider>
    )
}

export default MaintenancePage