
enum EReponseTypes {
    post    = 'POST',
    get     = 'GET',
}

export type HttpMethodType = keyof typeof EReponseTypes;