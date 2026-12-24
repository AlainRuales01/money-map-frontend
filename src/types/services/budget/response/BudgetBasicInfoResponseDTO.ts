export interface BudgetBasicInfoResponseDTO {
    id : string;
    description : string;
    amount : number;
    startDate : string;
    endDate : string;
    categoryName : string;
    isActive : boolean;
}