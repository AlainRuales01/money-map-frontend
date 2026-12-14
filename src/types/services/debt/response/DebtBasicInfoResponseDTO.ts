export interface DebtBasicInfoResponseDTO {
    id: string;
    description: string;
    amount: number;
    totalPaid: number;
    totalAdjustments: number;
    currentBalance: number;
    startDate: string;
    dueDate: string | null;
    debtType: string;
    status: string;
    isActive: boolean;
}