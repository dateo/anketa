
export type validatorFunction<T> = (val: T) => boolean; 

export function pathSegmentValidator(val: string): boolean {
    return false
}