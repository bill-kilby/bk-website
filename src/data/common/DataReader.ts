export interface DataReader<T>{
    read(path: string): Promise<T>
}