export interface AddDebtRequestDTO {
    description: string;
    amount: number;
    startDate: string;
    dueDate?: string | null;
    debtType: string;
}