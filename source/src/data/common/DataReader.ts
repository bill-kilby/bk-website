export interface DataReader<T>{
    read(json: string): T
}