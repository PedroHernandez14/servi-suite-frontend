'use client'
import React, {Fragment, ReactElement, useEffect, useState} from 'react';
import {TableProps, headerType, elementType, actiontype, selectType, changeValueType} from "@/app/_components/types";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import {CONNECTION} from "../../../services/Connection";
import Swal from "sweetalert2";
import saveAs from 'file-saver';
import Select from "react-select";

const Table = ({title, headers, elements, endButtons, topButtons, setElements, pagination}:TableProps) => {

    const router = useRouter()
    const [arrayTotalPage, setArrayTotalPage] = useState<number[]>([0]);

    if (pagination){
        useEffect(() => {
            setArrayTotalPage(Array.from(Array(pagination.last).keys()));
        }, [pagination.searchRef]);

    }

    const featchContent = (i : number) => {
        if (i > pagination!.last ){
            pagination!.setPage(pagination!.last)
        }else if (i< 1){
            pagination!.setPage(1)
        }else{
            pagination!.setPage(i)
        }
        pagination!.searchTrigger(!(pagination!.searchRef))
    }


    const handleFunc =  async (actionElement: actiontype, htmlElement?: any, complementaryAction?: actiontype, complementaryValue?: string, change?: changeValueType): Promise<void> => {

        const func = (await import(`@/app/_utils/${actionElement.func!.route}`)).default
        let response: elementType[][];
        Swal.fire({
            title: '¿Estás seguro?',
            text: '¿Deseas enviar los datos?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, realizar ',
            cancelButtonText: 'No, cancelar',
        }).then(async (result) => {
            if (result.isConfirmed) {
                switch (actionElement.type) {

                    case 1:

                        response = await func(actionElement.func!.apiroute, actionElement.func!.value)
                        break;

                    case 2:

                        response = await func(actionElement.func!.apiroute, {
                            planification: complementaryValue,
                            records: [{grade_id: htmlElement.value, academic_record_grade_id: complementaryAction!.id}]
                        })
                        break;
                    case 3:

                        response = await func(actionElement.func!.apiroute, {
                            period_code: complementaryValue,
                            planification_id: htmlElement.value,
                            academic_record_id: complementaryAction!.id
                        })
                        break;
                    case 4:
                        response = await func(actionElement.func!.apiroute, {
                            id: change?.id,
                            status_id: change?.status_id
                        }, actionElement.func!.apiIndex, actionElement.func!.httpType)
                        break;


                }

                if (actionElement.func!.canUpdate) {
                    // @ts-ignore
                    console.log(response)
                    setElements!(response!)
                }
            }
        })
    }

    const generateFile = async (route: string) : Promise<void> => await CONNECTION('post', route, '', 'blob')
        .then(res => {
            const contentDisposition = res.headers.get('Content-Disposition');
            let filename = route
            if (contentDisposition){
                filename = contentDisposition.split('filename=')[1].split(';')[0].replace(/"/g, '');
            }
            const blob = res.data;
            saveAs(new Blob([blob]),filename)
            Swal.fire({
                title: 'Exito',
                text: 'Se ha generado un archivo exitosamente',
                icon: 'success',
            });
        })
        .catch( err => {
            Swal.fire({
                title: '¡Error!',
                text: 'Se ha producido un error inesperado.',
                icon: 'error',
            });
            console.log(err)
        })

    const renderTableData = ( element : elementType ) : ReactElement | ReactElement[] => {

        switch (element.type) {

            case 0:
                return <span className={element.style} id={element.id}>
                    {typeof element.content === "string" ? element.content : ''}
                </span>
            case 1:
                return <div className={`grid grid-cols-${element.action?.length} grid-rows-1 gap-4`} id={element.id}>
                    {element.action ? element.action.map( (action: actiontype) => {
                        switch (action.type){
                            case 7:
                                return <div className={` ${action.style} py-2 px-3 rounded transition ease-in-out delay-150 hover:-translate-y-1 normal-case `}>
                                            <button
                                                       onClick={(e) => generateFile(action.route)}>
                                            {action.title}
                                            </button>
                                    </div>
                            case 1:
                                return <div className={`${action.style} py-2 px-3 rounded transition ease-in-out delay-150 hover:-translate-y-1 normal-case `}
                                onClick={ () => handleFunc(action)}>
                                        {action.title}
                                </div>

                            case 2:
                                return <div className={`${action.style} py-2 px-3 `}>
                                    <label htmlFor="" className={'flex flex-col w-full space-y-2'}>

                                        {action.content!.map!( (actionElement: actiontype) =>  <Select options={actionElement.content!.map( (item: selectType) => ({
                                            value: item.value,
                                            label: item.option
                                        }))} styles={{
                                            control: (baseStyles) => ({
                                                ...baseStyles,
                                                background: 'white',
                                                borderColor: '#989898',
                                            }),
                                            placeholder: (base) => ({
                                                ...base,
                                                color: '#465365'
                                            }),
                                            dropdownIndicator: (base) => ({
                                                ...base,
                                                color: '#465365',
                                            })
                                        }} placeholder={action.placeholder} onChange={ (e) => handleFunc(action, e, actionElement, action.func!.value)}/>)}
                                    </label>
                                </div>
                            case 3:
                                return <div className={`${action.style} py-2 px-3 `}>
                                    <label htmlFor="" className={'flex flex-col w-full space-y-2'}>

                                        {action.content!.map!((actionElement: actiontype) => <Select
                                            options={actionElement.content!.map((item: selectType) => ({
                                                value: item.value,
                                                label: item.option
                                            }))} styles={{
                                            control: (baseStyles) => ({
                                                ...baseStyles,
                                                background: 'white',
                                                borderColor: '#989898',
                                            }),
                                            placeholder: (base) => ({
                                                ...base,
                                                color: '#465365'
                                            }),
                                            dropdownIndicator: (base) => ({
                                                ...base,
                                                color: '#465365',
                                            })
                                        }} placeholder={action.placeholder} onChange={ (e) => handleFunc(action, e, actionElement, action.func!.value)}/>)}
                                    </label>
                                </div>
                            case 4:
                                return <div className={` ${action.style} py-2 px-3 rounded transition ease-in-out delay-150 hover:-translate-y-1 normal-case `}>
                                    <button
                                        onClick={(e) => handleFunc(action, e, undefined, undefined, action.changeContent)}>
                                        {action.title}
                                    </button>
                                </div>
                            case 0:
                                return <div className={`${action.style} py-2 px-3 `}>
                                        <span className={action.style} id={action.id}>
                                                {typeof action.content === "string" ? action.content : ''}
                                        </span>
                                </div>
                            default:
                                return <Link href={action.view}>
                                    <div
                                        className={` ${action.style} py-2 px-3 rounded transition ease-in-out delay-150 hover:-translate-y-1 normal-case `}>
                                        {action.title}
                                    </div>
                                </Link>

                        }

                    }) : <Fragment></Fragment>}
                </div>
            case 2:
                return <Fragment></Fragment>
            case 3:
                return <div className={element.style} id={element.id}>
                    <i className={element!.content!}></i>
                </div>

        }

        return <Fragment></Fragment>

    }

    const paginator = () => {
        if (!pagination)
            return <Fragment></Fragment>
        return <div className="py-2">
            <nav className="block">
                <ul className="flex pl-0 rounded list-none flex-wrap">
                    <li>
                        <button onClick={() => featchContent(pagination.page-1) }
                                className={`first:ml-0 text-xs font-semibold flex w-8 h-8 mx-1 p-0 rounded-xl
                                items-center justify-center leading-tight relative border border-zinc-300 bg-zinc-200 transition duration-300 ease-in-out hover:bg-unimar-action-light hover:-translate-y-1`}>
                            <i className="fas fa-chevron-left -ml-px"></i>
                        </button>
                    </li>
                    {arrayTotalPage.map( i => {
                        if (i > pagination.page-6 && i < pagination.page+4) {
                            return <li>
                                <button onClick={() => featchContent(i+1) }
                                        className={`first:ml-0 text-xs font-semibold flex w-8 h-8 mx-1 p-0 rounded-xl
                                items-center justify-center leading-tight relative border border-zinc-300 transition duration-300 ease-in-out hover:bg-unimar-action-light hover:-translate-y-1  ${pagination.page === i+1 ? 'bg-unimar-action-light' : 'bg-white'}`}>
                                    {i+1}
                                </button>
                            </li>
                        }
                    })}
                    <li>
                        <button onClick={() => featchContent(pagination.page+1) }
                                className={`first:ml-0 text-xs font-semibold flex w-8 h-8 mx-1 p-0 rounded-xl
                                items-center justify-center leading-tight relative border border-zinc-300 bg-zinc-200 transition duration-300 ease-in-out hover:bg-unimar-action-light hover:-translate-y-1`}>
                            <i className="fas fa-chevron-right -ml-px"></i>
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    }

    return (
        <section className={'flex h-full w-full '}>

            <div
                className={'flex flex-col w-full h-full bg-white  rounded-xl border border-light-gray '}>

                <div className={'flex p-4 h-16 '}>

                    <div className={'flex flex-wrap h-full items-center bg w-3/12'}>

                            <span className={'text-xl font-medium'}>
                                {title}
                            </span>

                    </div>

                    <div className={'flex flex-wrap w-9/12 items-center text-center justify-end space-x-4 '}>
                        {topButtons ? topButtons.map(button => {
                            switch (button.type) {
                                case 7:
                                    return <div className={`${button.color} ${button.size} text-white font-semibold`}>
                                        <button
                                            onClick={(e) => generateFile(button.route)}>
                                            {button.title} <i className={button!.icon!}></i>
                                        </button>
                                    </div>
                                default:
                                    return <Link href={button.route} className={`${button.color} ${button.size}`}>
                                                    <span className={'text-white font-semibold'}>
                                                        {button.title}
                                                    </span>
                                    </Link>
                            }
                        }) : <Fragment></Fragment>}

                    </div>

                </div>

                <div
                    className={'flex flex-col h-5/6 rounded-2xl bg-super-light-gray border-t border-b border-light-gray shadow-xl'}>

                    <div className={'flex overflow-y-auto h-full '}>

                        <table className={'table-auto h-24 w-full'}>
                            <thead className={'border-light-gray h-6'}>
                            <tr>
                                {headers ? headers.map((header: headerType) => <th id={header.key} className={'sticky top-0 bg-white-gray shadow-lg border-semi-gray z-10 '}>
                                        <span className={'font-semibold'}>
                                            {header.title}
                                        </span>
                                </th>) : <Fragment></Fragment>}
                            </tr>
                            </thead>

                            <tbody className={'overflow-y-scroll h-full'}>
                            {elements ? elements.map((element: elementType[], index: number) =>

                                <tr key={index + Math.random()}
                                    className={(index % 2 === 0 ? "bg-white" : "bg-white-gray") + " hover:bg-neutral-100"}>
                                    {element.map((element: elementType) => <td
                                        className={'px-6 align-middle border border-light-gray py-3 text-xs uppercase border-l-0' +
                                            ' border-r whitespace-nowrap font-medium text-center z-0'}>

                                        {renderTableData(element)}

                                    </td>)}
                                </tr>
                            ) : <>
                                <tr>
                                    <td>
                                        No hay elementos disponibles
                                    </td>
                                </tr>
                            </>

                            }
                            </tbody>

                        </table>

                    </div>

                </div>

                <div className="flex flex-wrap w-full px-4 py-1 sticky botton-0 z-20 bg-white-gray ">

                    <div className={'flex flex-warp w-2/12 h-full justify-start space-x-2 items-center'}>

                        <button
                            className={'w-full bg-semi-gray rounded transition transform hover:-translate-y-1' +
                                ' motion-reduce:transition-none motion-reduce:hover:transform-none hover:font-semibold hover:bg-gray p-1 rounded-lg px-4'}
                            onClick={() => router.back()}>
                            <span className={'text-white font-semibold'}>
                                Regresar
                            </span>
                        </button>

                    </div>

                    <section className={'flex flex-warp w-10/12 items-center justify-end '}>

                        {paginator()}
                        {/*<div className={'border rounded-lg px-3 py-1 bg-light-gray'}>
                            <span className={'fa fa-chevron-left'}></span>
                        </div>
                        <div>
                            1
                        </div>
                        <div>
                            2
                        </div>
                        <div className={'border rounded-lg px-3 py-1'}>
                            <span className={'fa fa-chevron-right'}></span>
                        </div>*/}
                    </section>


                </div>

            </div>

        </section>
    );
};

export default Table;
