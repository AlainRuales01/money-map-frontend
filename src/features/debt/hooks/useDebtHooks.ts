import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { debtService } from "../services/debtService";
import { useAlert } from "@/components/context/AlertContext";
import { getApiResponseMessageError } from "@/utils/moneyMapApiUtil";
import { MONEY_MAP_KEY_CONSTANTS } from "@/constants/moneyMapKeys";
import { QUERY_CACHE_TIMES } from "@/constants/queryCacheTimes";
import type {
  AddDebtRequestDTO,
  GetDebtBasicInfoRequestDTO,
  GetDebtUpdateInfoRequestDTO,
  GetNotPaidDebtDropDownOptionsRequestDTO,
  UpdateDebtRequestDTO,
} from "@/types/services/debt";

const DEBTS_KEY = MONEY_MAP_KEY_CONSTANTS.DEBTS;

export const useDebtsBasicInfoQuery = (request: GetDebtBasicInfoRequestDTO) => {
  return useQuery({
    queryKey: [DEBTS_KEY, "basicInfo", request],
    queryFn: () => debtService.getDebtsBasicInfo(request),
  });
};

export const useDebtUpdateInfoQuery = ({ id }: GetDebtUpdateInfoRequestDTO) => {
  return useQuery({
    queryKey: [DEBTS_KEY, "updateInfo", { id }],
    queryFn: () => debtService.getDebtUpdateInfo({ id }),
  });
};

export const useDebtTypeDropDownOptionsQuery = () => {
  return useQuery({
    queryKey: [DEBTS_KEY, "debtTypeDropDownOptions"],
    queryFn: () => debtService.getDebtTypeDropDownOptions(),
    ...QUERY_CACHE_TIMES.STATIC_REFERENCE,
  });
};

export const useAddDebtMutation = () => {
  const queryClient = useQueryClient();
  const { showAlert } = useAlert();

  return useMutation({
    mutationKey: [DEBTS_KEY, "addDebt"],
    mutationFn: (debt: AddDebtRequestDTO) => debtService.addDebt(debt),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DEBTS_KEY] });
      showAlert("Debt added successfully", "success");
    },
    onError: (error: unknown) => {
      const errorMessage = getApiResponseMessageError(error);
      showAlert(errorMessage, "error");
    },
  });
};

export const useUpdateDebtMutation = () => {
  const queryClient = useQueryClient();
  const { showAlert } = useAlert();

  return useMutation({
    mutationKey: [DEBTS_KEY, "updateDebt"],
    mutationFn: (debt: UpdateDebtRequestDTO) => debtService.updateDebt(debt),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DEBTS_KEY] });
      showAlert("Debt updated successfully", "success");
    },
    onError: (error: unknown) => {
      const errorMessage = getApiResponseMessageError(error);
      showAlert(errorMessage, "error");
    },
  });
};

export const useNotPaidDebtDropDownOptionsQuery = (request: GetNotPaidDebtDropDownOptionsRequestDTO, options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: [DEBTS_KEY, "notPaidDebtDropDownOptions", request.categoryTypeId],
    queryFn: () => debtService.getNotPaidDebtDropDownOptions(request),
    enabled: options?.enabled,
  });
};

export const useDebtDropDownOptionsQuery = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: [DEBTS_KEY, "dropDownOptions"],
    queryFn: () => debtService.getDebtDropDownOptions(),
    enabled: options?.enabled,
  });
};
