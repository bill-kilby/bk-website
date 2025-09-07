export interface DataVerifier<T>{
    verify(value: T): boolean | Promise<boolean>
}