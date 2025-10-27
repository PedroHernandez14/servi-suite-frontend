//@types.auth.ts

export interface loginParams {
    email: string;
    password: string;
};

export type AuthContextType = {

    canAccess: boolean
    login?:(email: string, password: string) => Promise<boolean>;
    logout?: () => boolean;
    targetRoute: string,
    setTargetRoute : (location: string) => void,
    isLoading: boolean,
    setLoading: (isLoading: boolean) => void

};

export type credentialsType = {
    params: loginParams
}