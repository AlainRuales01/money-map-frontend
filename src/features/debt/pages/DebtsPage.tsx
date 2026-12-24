import { useEffect, useState } from "react";
import { useAlert } from "@/components/context/AlertContext";
import { getApiResponseMessageError } from "@/utils/moneyMapApiUtil";
import type { GetDebtBasicInfoRequestDTO } from "@/types/services/debt";
import { useDebtsBasicInfoQuery } from "../hooks/useDebtHooks";
import DebtTable from "../components/DebtTable";
import ToolbarDebt from "../components/ToolbarDebt";

const DebtsPage = () => {
  const [filters, setFilters] = useState<GetDebtBasicInfoRequestDTO>({
    onlyActive: true,
  });

  const { showAlert } = useAlert();
  const query = useDebtsBasicInfoQuery(filters);

  useEffect(() => {
    if (query.isError) {
      showAlert(getApiResponseMessageError(query.error), "error");
    }
  }, [query.isError, query.error, showAlert]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Debts</h1>
      <ToolbarDebt
        onSearch={(
          description,
          debtType,
          status,
          startDate,
          endDate,
          onlyActive,
        ) =>
          setFilters({
            description: description || undefined,
            debtType: debtType || undefined,
            status: status || undefined,
            startDate: startDate || undefined,
            endDate: endDate || undefined,
            onlyActive,
          })
        }
      />
      <DebtTable debts={query.data ?? []} />
    </div>
  );
};

export default DebtsPage;
