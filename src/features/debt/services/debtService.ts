import { moneyMapClient } from "@/services/api/clients/moneyMapClient";
import type {
  AddDebtRequestDTO,
  DebtBasicInfoResponseDTO,
  DebtDropdownOptionDTO,
  DebtTypeDropdownOptionDTO,
  DebtUpdateInfoResponseDTO,
  GetDebtBasicInfoRequestDTO,
  GetDebtUpdateInfoRequestDTO,
  GetNotPaidDebtDropDownOptionsRequestDTO,
  UpdateDebtRequestDTO,
} from "@/types/services/debt";
import type { DropdownOptionDTO } from "@/types/services/common/DropdownOptionDTO";

const BASE_URL = "/Debt";

export const debtService = {
  async addDebt(debt: AddDebtRequestDTO): Promise<void> {
    const endPoint = `${BASE_URL}/AddDebt`;
    await moneyMapClient.post(endPoint, debt);
  },

  async updateDebt(debt: UpdateDebtRequestDTO): Promise<void> {
    const endPoint = `${BASE_URL}/UpdateDebt`;
    await moneyMapClient.put(endPoint, debt);
  },

  async getDebtsBasicInfo(request: GetDebtBasicInfoRequestDTO): Promise<DebtBasicInfoResponseDTO[]> {
    const endPoint = `${BASE_URL}/GetDebtsBasicInfo`;
    return await moneyMapClient.get(endPoint, { params: request });
  },

  async getDebtUpdateInfo(request: GetDebtUpdateInfoRequestDTO): Promise<DebtUpdateInfoResponseDTO | null> {
    const endPoint = `${BASE_URL}/GetDebtUpdateInfo`;
    return await moneyMapClient.get(endPoint, { params: request });
  },

  async getDebtTypeDropDownOptions(): Promise<DebtTypeDropdownOptionDTO[]> {
    const endPoint = `${BASE_URL}/GetDebtTypeDropDownOptions`;
    return await moneyMapClient.get(endPoint);
  },

  async getNotPaidDebtDropDownOptions(request: GetNotPaidDebtDropDownOptionsRequestDTO): Promise<DebtDropdownOptionDTO[]> {
    const endPoint = `${BASE_URL}/GetNotPaidDebtDropDownOptions`;
    return await moneyMapClient.get(endPoint, { params: request });
  },

  async getDebtDropDownOptions(): Promise<DropdownOptionDTO[]> {
    const endPoint = `${BASE_URL}/GetDebtDropDownOptions`;
    return await moneyMapClient.get(endPoint);
  },
};
