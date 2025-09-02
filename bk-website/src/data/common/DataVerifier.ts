export interface DataVerifier<T>{
    verify(path: T): boolean
}