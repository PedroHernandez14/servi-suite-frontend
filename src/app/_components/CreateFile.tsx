'use client'
import React, {useEffect, useState} from 'react';
import {createAndViewProps, dataCapsuleType, elementType, Option, selectType} from "@/app/_components/types";
import {CONNECTION} from "../../../services/FileConnection";
import Swal from 'sweetalert2'
import { useRouter } from 'next/navigation';
import LoadingIcon from "@/app/_components/Loading";
import saveAs from "file-saver";

const CreateFile = ({title, fetchRoutes, buttons, fileTitle, formTitle} : createAndViewProps) => {

    const router = useRouter()

    const [ isFetching, setIsFetching ] = useState<boolean>(true)
    const [file, setFile] = useState<File | null>(null);
    const [ elements, setElements ] = useState<elementType[]>()
    const [ dataCapsules, setDataCapsules ] = useState<{ [key: string]: string }>(
        {}
    );

    useEffect(() => {

        if(elements === undefined) {
            const principalFetch = async (): Promise<void> => await CONNECTION('get', fetchRoutes.get )
                .then( res => {

                    if (res.status === 200) {
                        setElements(res.data)
                    }else {
                        console.log(res)
                    }

                })
                .catch( err => console.log(err))

            principalFetch()
        }else {
            // Aqui seteamos el arreglo que se va a mandar a través del request, respetando la nomenclatura key-contenido
            setDataCapsules(elements.map( (element : elementType)  => ({[element.id]: element.content}) ))
            setTimeout( ()=> {
                setIsFetching(false)
            }, 1000)

        }

    }, [elements])

    const handleChange =  (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0] ?? null;
        if(selectedFile){
            setFile(selectedFile);
        }else{
            console.error('No file selected');
            Swal.fire({
                title: 'Alerta',
                text: 'No ha adjuntado ningun archivo',
                icon: 'warning',
            });
        }
    }

    const handleOtherFormDataChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setDataCapsules((prevData) => ({ ...prevData, [name]: value }));
    };

    const confirmEvent = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        e.preventDefault();

        Swal.fire({
            title: '¿Estás seguro?',
            text: '¿Deseas enviar los datos?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, realizar ',
            cancelButtonText: 'No, cancelar',
        }).then((result) => {
            if (result.isConfirmed) {
                const formData = new FormData();
                formData.append('community', file, file.name);
                submit(formData)
                Swal.fire({
                    title: 'Enviado',
                    text: 'Se estan cargando los datos al sistema, este proceso puede tardar varios segundos.',
                    icon: 'success',
                });
            }
        })
    }

    const submit = async (data: any) : Promise<void> => await CONNECTION('post', fetchRoutes.post!,  data, undefined, true)
        .then( res => {
            console.log(res.data)
            console.log(res.status == 420)
            if(res.status == 420){
                Swal.fire({
                    title: <div>{`¡Alerta! <br> ${res.data.title}`}</div>,
                    text: res.data.message,
                    icon: 'warning',
                });
            }else{
                const contentDisposition = res.headers.get('Content-Disposition');
                let filename = ''
                if (contentDisposition){
                    filename = contentDisposition.split('filename=')[1].split(';')[0].replace(/"/g, '');
                }
                const blob = new Blob([res.data.data], { type: 'text/plain' });
                saveAs(blob,filename)
                Swal.fire({
                    title: 'Exito',
                    text: 'Se ha generado un archivo exitosamente',
                    icon: 'success',
                });
            }

        })
        .catch( err => {
            Swal.fire({
                title: '¡Error!',
                text: 'Se ha producido un error inesperado.',
                icon: 'error',
            });
            console.log(err)
        })

    return isFetching ?
        <div><LoadingIcon style={'grid h-full w-full justify-center place-content-middle place-content-center'}/></div> : (
            <div className={'h-full w-full rounded-xl bg-white shadow-xl'}>
                <div className={'flex flex-wrap h-full w-full shadow-inner'}>

                    <section className={'flex items-center h-1/6 p-4 bg-white-gray w-full rounded-t-xl  shadow'}>
                    <span className={'text-2xl'}>
                        {title}
                    </span>
                    </section>

                    <div className={'flex flex-wrap h-4/6 w-full overflow-y-scroll '}>

                        <div className={'flex w-6/12 justify-center items-center px-6'}>
                            <label htmlFor="" className={'w-full space-y-2'}>
                        <span className={'text-xl font-bold'}>
                            {formTitle}
                        </span>
                                <input type="file" className={'px-6 py-2 w-full rounded border border-semi-gray shadow'}
                                       name={fileTitle}
                                       onChange={(e) => handleChange(e)}
                                />
                            </label>
                        </div>

                    </div>

                    <section
                        className={'flex w-full items-center justify-end px-4  shadow-xl rounded-b-xl bg-light-gray space-x-4'}>

                        <div className={'bg-semi-gray px-6 py-2 rounded hover:text-white transition ease-in-out delay-0 ' +
                            'hover:-translate-y-0.5 hover:font-semibold hover:bg-red-800'} onClick={ () => router.back()}>
                        <span className={'text-white font-semibold'}>
                            Regresar
                        </span>
                        </div>
                        <div className={'bg-unimar-blue px-6 py-2 rounded hover:bg-green-600 hover:text-white' +
                            ' transition ease-in-out delay-0 hover:-translate-y-0.5 hover:font-medium focus:bg-green-700'}
                             onClick={ (e) => confirmEvent(e)} >
                        <span className={'text-white font-semibold'}>
                            Guardar
                        </span>
                        </div>
                    </section>

                </div>

            </div>
        );
};

export default CreateFile;