export interface DataReader<T>{
    readData(path: string): T
}