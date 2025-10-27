import React, {Fragment, ReactElement} from 'react';
import Card from "@/app/_components/Card";

const Page = () => {

    const body = () : ReactElement => <div className={'flex flex-col p-4'}>

        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus porta cursus accumsan. Etiam finibus massa a volutpat volutpat. Integer pulvinar viverra sodales.
        </p>

    </div>

    const buttons = () : ReactElement => <Fragment>
        <button className={'bg-red-200 rounded shadow shadow-semi-gray w-28 '}>
            Aceptar
        </button>

    </Fragment>

    const headers : String[] = [
        'Cabecera 1',
        'Cabecera 2',
        'Cabecera 3',
        'Cabecera 4',
    ];

    return (
        <div className={'flex flex-col h-full rounded-xl p-4 space-y-4'}>

            <section className={'flex h-1/4 flex-warp space-x-4'}>
                <Card title={'Card de ejemplo'} weight={"w-6/12"} height={"h-full"} color={"bg-white"} body={body()}
                      hasButtons buttons={buttons()}/>
            </section>


            <section className={'flex h-3/4 overflow-y-auto'}>

                <div
                    className={'flex flex-col w-full h-full bg-white overflow-y-auto rounded-xl shadow-2xl border border-light-gray '}>

                    <div className={'flex h-1/6 p-4 '}>

                        <div className={'flex flex-wrap h-full items-center w-3/12'}>

                            <span className={'text-xl font-medium'}>
                                Nombre de index
                            </span>

                        </div>

                        <div className={'flex flex-wrap w-9/12 items-center justify-end space-x-4 '}>

                            <button className={'w-2/6 bg-green-600 h-3/6 rounded'}>
                                <span className={'text-white font-semibold'}>
                                    Exportar
                                </span>
                            </button>

                            <button className={'w-2/6 bg-blue-600 h-3/6 rounded'}>
                                <span className={'text-white font-semibold'}>
                                    Crear registro
                                </span>
                            </button>

                        </div>

                    </div>

                    <div
                        className={'flex flex-col h-4/6 rounded-2xl bg-white-gray border-t border-b border-light-gray shadow-xl'}>


                    </div>

                    <div className="flex flex-wrap h-1/6 w-full p-4">

                        <div className={'flex flex-warp w-5/12 h-full  justify-start space-x-2 items-center'}>

                            <button className={'w-2/6 bg-red-600 h-3/6 rounded'}>
                                <span className={'text-white font-semibold'}>
                                    Regresar
                                </span>
                            </button>

                            <button className={'w-2/6 bg-yellow-600 h-3/6 rounded'}>
                                <span className={'text-white font-semibold'}>
                                    Refrescar
                                </span>
                            </button>

                        </div>

                        <div className={'flex flex-wrap w-7/12 h-full justify-end items-center space-x-1'}>

                            <div className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">
                                <i className={'fa fa-chevron-left'}></i>
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">1
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">2
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">3
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">4
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">5
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">6
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">7
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">8
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">9
                            </div>
                            <div
                                className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">10
                            </div>
                            <div className="flex h-8 w-8 rounded-full border border-gray items-center justify-center">
                                <i className={'fa fa-chevron-right'}></i>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default Page;