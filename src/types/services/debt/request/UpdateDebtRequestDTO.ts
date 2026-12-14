export interface UpdateDebtRequestDTO {
    id: string;
    description: string;
    amount: number;
    startDate: string;
    dueDate?: string | null;
    debtType: string;
}