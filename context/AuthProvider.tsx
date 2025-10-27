'use client';
import react, {createContext, PropsWithChildren, useEffect, useState} from "react";
import { usePathname, useRouter } from 'next/navigation';
import {AuthContextType, credentialsType, loginParams} from "../@types/auth";
import {CONNECTION} from "../services/Connection";
import {tuple} from "ts-interface-checker";
import Swal from "sweetalert2";


export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

const saveToken = (token: string): void => {
    window.localStorage.setItem('token', token);
}

const getToken = (): string | null => {
    return window.localStorage.getItem('token');
}

const removeToken = (): void => {
    return window.localStorage.removeItem('token')
}

export const AuthProvider = ({children} : PropsWithChildren<{}>) => {

    //Some hooks
    const router = useRouter();
    const pathname = usePathname();
    //

    const [ canAccess, setCanAccess ] = useState<boolean>(false)
    const [ permission, setPermissions ] = useState<string[]>([])
    const [ isLoading, setLoading ] = useState<boolean>(false)
    const [ targetRoute, setTargetRoute ] = useState<string>('')
    const [ refreshed, setRefreshed ] = useState<boolean>(true)

    useEffect( () => {

        //Here we validate if the page contains a valid token everytime the page changes
        const isValidToken = async (): Promise<void> => {

            return await CONNECTION('post', 'general/check')
                .then((res: any) => {

                    if (res.status !== 200){

                        if(pathname !== '/login') {
                            router.push('/login')
                        }

                    }else {

                        if (refreshed) {
                            setRefreshed(false)
                            setLoading(true)
                            router.push('/tablero/periodos')
                        }

                        if(!pathname!.includes('/tablero') || pathname === '/tablero' )
                            router.push('/tablero/periodos')

                    }

                })
                .catch((err: any) => {
                    console.log(err)
                })
                .finally(() => {
                    setRefreshed(false)
                    setTimeout( () => {
                        setLoading(false)
                    }, 2200)
                })

        }

        isValidToken();

    } , [pathname]);

    const login = async (email: string, password: string) : Promise<boolean> => {

        let logged: boolean = false;
        setLoading(true)

        const response =  await CONNECTION('post', 'login', JSON.stringify({email, password}) )
            .then( (res: any): void => {

                if (res.status === 200){

                    saveToken(res.data.token)
                    router.push('tablero/periodos')

                }else if (res.status === 401){
                    Swal.fire({
                        title: 'Alerta',
                        text: 'El correo o la contraseña que ha ingresado, son incorrectas, por favor vuelva a introducirlas',
                        icon: 'warning',
                    });
                }

            })
            .catch( ( err: any ): void  => {
                console.log(err)
            })
            .finally(() => {
                setTimeout( () => {
                    setLoading(false)
                }, 2000)
            })

        return logged;
    }

    const logout = (): boolean => {

        try {
            removeToken();
            router.push('/login');
            return true;
        }catch (error) {
            return false;
        }

    }


    return (
        <AuthContext.Provider value={{
            canAccess,
            login,
            logout,
            targetRoute,
            setTargetRoute,
            isLoading,
            setLoading
        }}>
            {children}
        </AuthContext.Provider>
    );

}
