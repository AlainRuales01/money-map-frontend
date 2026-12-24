export interface DebtUpdateInfoResponseDTO {
    id: string;
    description: string;
    amount: number;
    startDate: string;
    dueDate: string | null;
    debtType: string;
    financialTransactionDescription: string | null;
    isModifiable: boolean;
}