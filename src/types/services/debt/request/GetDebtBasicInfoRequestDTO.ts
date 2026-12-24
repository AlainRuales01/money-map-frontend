export interface GetDebtBasicInfoRequestDTO {
    description?: string;
    debtType?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    onlyActive?: boolean;
}