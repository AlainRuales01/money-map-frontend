import { useEffect, useState } from "react";
import { useAlert } from "@/components/context/AlertContext";
import { getApiResponseMessageError } from "@/utils/moneyMapApiUtil";
import type { DebtUpdateInfoResponseDTO } from "@/types/services/debt";
import {
  useDebtTypeDropDownOptionsQuery,
  useUpdateDebtMutation,
} from "../hooks/useDebtHooks";
import DebtFormFields from "./DebtFormFields";

const EditDebtForm = ({
  debt,
  onClose,
}: {
  debt: DebtUpdateInfoResponseDTO;
  onClose: () => void;
}) => {
  const [form, setForm] = useState({
    description: debt.description,
    amount: debt.amount,
    startDate: debt.startDate,
    dueDate: debt.dueDate ?? "",
    debtType: debt.debtType,
  });

  const { showAlert } = useAlert();
  const { mutate } = useUpdateDebtMutation();

  const {
    data: debtTypes = [],
    isError: isErrorDebtTypes,
    error: errorDebtTypes,
  } = useDebtTypeDropDownOptionsQuery();

  useEffect(() => {
    if (isErrorDebtTypes) {
      const errorMessage = getApiResponseMessageError(errorDebtTypes);
      showAlert(errorMessage, "error");
    }
  }, [isErrorDebtTypes, errorDebtTypes, showAlert]);

  const update = (field: string, value: string | number) => {
    if (!debt.isModifiable || field === "debtType") {
      return;
    }
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!debt.isModifiable) {
      return;
    }

    if (!form.description.trim() || !form.startDate || !form.amount) {
      showAlert("Description, amount, and start date are required", "info");
      return;
    }

    if (form.amount < 0.01) {
      showAlert("Amount must be at least 0.01", "info");
      return;
    }

    if (form.dueDate && new Date(form.dueDate) < new Date(form.startDate)) {
      showAlert("Due date cannot be before the start date", "info");
      return;
    }

    mutate(
      {
        id: debt.id,
        description: form.description.trim(),
        amount: form.amount,
        startDate: form.startDate,
        dueDate: form.dueDate || null,
      },
      { onSuccess: onClose },
    );
  };

  return (
    <form onSubmit={submit}>
      <div className="flex flex-col gap-2 p-4">
        <DebtFormFields
          {...form}
          debtTypes={debtTypes}
          isEditForm={true}
          isModifiable={debt.isModifiable}
          financialTransactionDescription={debt.financialTransactionDescription}
          onChange={update}
        />
        {debt.isModifiable ? (
          <button
            type="submit"
            className="bg-blue-500 text-white px-2 py-1 rounded"
          >
            Save Changes
          </button>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-500 text-white px-2 py-1 rounded"
          >
            Close
          </button>
        )}
      </div>
    </form>
  );
};

export default EditDebtForm;
