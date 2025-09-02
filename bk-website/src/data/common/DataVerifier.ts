export interface DataReader<T, U>{
    verifyData(path: T): U
}