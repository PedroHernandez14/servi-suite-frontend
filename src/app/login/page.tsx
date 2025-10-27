'use client';
import React, {useContext, useState} from 'react';
import Image from 'next/image'
import {AuthContext} from "../../../context/AuthProvider";

export default function Login() {

    const [ password, setPassword ] = useState<string>('');
    const [ email, setEmail ] = useState<string>('');
    const { login } = useContext(AuthContext);
    const [seePassword, setSeePassword] = useState<boolean>(false);


    return (
        <main className={'flex flex-wrap w-full h-screen '}>

            <section className={'w-6/12 h-screen p-4'}>

                <div className={'flex flex-col h-full rounded-r-3xl rounded-l p-4 items-center justify-center'}>

                    <div className={'w-6/12'}>

                        <p className={'flex flex-col'}>

                            <span className={'font-semibold text-xl text-gray tracking-wide '}>
                                Inicio de sesión
                            </span>
                                <br/>
                            <span className={'text-gray text-lg w-9/12'}>
                                Por favor, introduzca su correo electronico institucional y contraseña
                            </span>

                        </p>

                        <form className={'flex flex-col h-full'}>

                            <label htmlFor="email">
                                <div className={'flex flex-col mt-6'}>
                                    <input type="text" id={'email'} placeholder={'Correo electronico'}
                                           className={'border border-gray rounded-md py-4 px-4 bg-light-gray'}
                                           onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </label>

                            <label htmlFor="password">
                                <div className={'flex flex-wrap mt-4'}>
                                    <input type={!seePassword ? 'password' : 'text'} id={'email'} placeholder={'Contraseña'}
                                           className={'border-l border-t border-b border-gray rounded-l-md py-4 px-4 w-11/12 bg-light-gray'}
                                           onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <div className={'flex items-center justify-center w-1/12 bg-zinc-300 rounded-r-md border-b border-t border-r border-gray transition ease-in-out delay-150 hover:bg-zinc-400 cursor-pointer'}
                                        onClick={() => setSeePassword(!seePassword)}>
                                            <i className="fa fa-eye" aria-hidden="true"></i>
                                    </div>
                                </div>
                            </label>

                            <div
                                className={'mt-8 bg-gray rounded-xl p-4 shadow shadow-gray cursor-pointer transition ease-in-out delay-150 hover:bg-zinc-600 '} onClick={ () => login!(email, password)}>
                                <span className={'font-medium text-white '}>
                                    Iniciar sesión
                                </span>
                            </div>

                        </form>

                    </div>

                </div>

            </section>

            <section className={'w-6/12 h-screen p-4'}>
                <div
                    className={'flex flex-col h-full bg-unimar-blue rounded-l-3xl rounded-r-md rounded-r shadow-2xl shadow-black'}>

                    <div className={'flex h-fit w-full justify-center mt-8'}>

                        <div className={'flex text-white font-medium w-fit align-middle'}>

                            <Image src={'/logo-white.png'} alt={'Logo'} height={114} width={114}/>

                            <div className={'inline-flex items-center justify-center'}>

                                <p className={'ml-2 text-start h-fit'}>
                                    <span className={'text-white font-semibold text-5xl tracking-widest'}>
                                        SERVI SUITE
                                    </span>
                                    <br/>
                                </p>

                            </div>

                        </div>

                        <div className={'flex ml-3 text-white border-l-2 items-center justify-center'}>
                            <div className={'ml-4'}>
                                <h1 className={'font-medium text-lg'}>
                                    Vicerrectorado de
                                    Extensión
                                </h1>
                            </div>

                        </div>

                    </div>

                    <div className={'flex justify-center align-middle items-center h-full '}>
                        <Image src={'/image-login.jpg'} className={'rounded-3xl shadow-2xl'} alt={'Login image'} height={600} width={600}/>
                    </div>

                </div>

            </section>

        </main>
    );
}
