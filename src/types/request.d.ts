//ele receb o .d pos o proprio express entende esse .d como uma tipagem global

declare namespace Express{
    export interface Request{
        user_id: string
    }
}