export interface DataReader<T>{
    read(path: string): T
}