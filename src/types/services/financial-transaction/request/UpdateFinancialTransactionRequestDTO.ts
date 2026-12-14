export interface UpdateFinancialTransactionRequestDTO {
    id : string;
    description : string;
    date : string;
    amount : number;
    financialResourceId : string;
    destinationFinancialResourceId?: string | null;
    isDeleted : boolean;
}
