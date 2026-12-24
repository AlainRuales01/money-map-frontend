export interface AddFinancialTransactionRequestDTO {
    description : string;
    date: string;
    amount: number;
    categoryId: string;
    financialResourceId: string;
    destinationFinancialResourceId?: string | null;
    createAssociatedDebt: boolean;
    dueDate?: string | null;
    paidDebtId?: string | null;
}