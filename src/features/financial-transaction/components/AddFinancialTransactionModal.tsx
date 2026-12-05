import { useEffect, useState } from "react";
import { useAlert } from "@/components/context/AlertContext";
import { useAddFinancialTransactionMutation } from "../hooks/useFinancialTransactionHooks";
import TransactionFormFields from "./TransactionFormFields";
import { getApiResponseMessageError } from "@/utils/moneyMapApiUtil";
import { useCategoriesDropDownOptionsQuery } from "@/features/category/hooks/useCategoryHooks";
import { useFinancialResourcesDropDownOptionsQuery } from "@/features/financial-resource/hooks/useFinancialResourceHooks";
import { useCategoryTypesDropDownOptionsQuery } from "@/features/category-type/hooks/useCategoryTypeHooks";
import { CategoryTypeCode } from "@/constants/categoryTypeCode";

const AddFinancialTransactionModal = ({ onClose }: { onClose: () => void }) => {
  const [isPayDebt, setIsPayDebt] = useState<boolean>(false);
  const [form, setForm] = useState({
    description: "",
    date: "",
    amount: 0,
    categoryTypeId: "",
    categoryId: "",
    financialResourceId: "",
    destinationFinancialResourceId: "",
    createAssociatedDebt: false,
    dueDate: "",
    paidDebtId: "",
  });
  const { showAlert } = useAlert();
  const { mutate } = useAddFinancialTransactionMutation();

  const {
    data: categoryTypes = [],
    isError: isErrorCategoryTypes,
    error: errorCategoryTypes,
  } = useCategoryTypesDropDownOptionsQuery();

  const {
    data: categories = [],
    isError: isErrorCategories,
    error: errorCategories,
  } = useCategoriesDropDownOptionsQuery();

  const {
    data: financialResources = [],
    isError: isErrorFinancialResources,
    error: errorFinancialResources,
  } = useFinancialResourcesDropDownOptionsQuery();

  useEffect(() => {
    if (isErrorCategoryTypes) {
      const errorMessage = getApiResponseMessageError(errorCategoryTypes);
      showAlert(errorMessage, "error");
    }
  }, [isErrorCategoryTypes, errorCategoryTypes, showAlert]);

  useEffect(() => {
    if (isErrorCategories) {
      const errorMessage = getApiResponseMessageError(errorCategories);
      showAlert(errorMessage, "error");
    }
  }, [isErrorCategories, errorCategories, showAlert]);

  useEffect(() => {
    if (isErrorFinancialResources) {
      const errorMessage = getApiResponseMessageError(errorFinancialResources);
      showAlert(errorMessage, "error");
    }
  }, [isErrorFinancialResources, errorFinancialResources, showAlert]);

  const update = (field: string, value: string | number | boolean) =>
    setForm((current) => ({ ...current, [field]: value }));

  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !form.description ||
      !form.date ||
      !form.amount ||
      !form.categoryId ||
      !form.financialResourceId
    ) {
      showAlert(
        "Description, Date, amount, category, and source resource are required",
        "info",
      );
      return;
    }

    if (isPayDebt && !form.paidDebtId) {
      showAlert("Please select a debt to pay", "info");
      return;
    }

    const selectedCategoryType = categoryTypes.find(
      (ct) => ct.id === form.categoryTypeId,
    );
    const isTransfer =
      selectedCategoryType?.code?.toUpperCase() === CategoryTypeCode.TRANSFER;
    if (isTransfer) {
      if (!form.destinationFinancialResourceId) {
        showAlert(
          "Destination Financial resource is required for transfer transactions",
          "info",
        );
        return;
      }

      if (form.financialResourceId === form.destinationFinancialResourceId) {
        showAlert(
          "Destination Financial resource cannot be the same as the Source Financial resource",
          "info",
        );
        return;
      }
    }

    if (form.amount <= 0) {
      showAlert("Amount must be greater than 0", "info");
      return;
    }

    if (form.dueDate && new Date(form.dueDate) < new Date(form.date)) {
      showAlert("Due date cannot be before the transaction date", "info");
      return;
    }

    mutate(
      {
        ...form,
        destinationFinancialResourceId:
          isTransfer && form.destinationFinancialResourceId
            ? form.destinationFinancialResourceId
            : undefined,
        dueDate:
          form.createAssociatedDebt && form.dueDate ? form.dueDate : undefined,
        paidDebtId:
          isPayDebt && form.paidDebtId ? form.paidDebtId : undefined,
      },
      { onSuccess: onClose },
    );
  };

  return (
    <form onSubmit={submit}>
      <div className="flex flex-col gap-2 p-4">
        <TransactionFormFields
          {...form}
          isPayDebt={isPayDebt}
          onPayDebtChange={setIsPayDebt}
          categoryTypes={categoryTypes}
          categories={categories}
          financialResources={financialResources}
          isEditForm={false}
          onChange={update}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-2 py-1 rounded"
        >
          Add
        </button>
      </div>
    </form>
  );
};

export default AddFinancialTransactionModal;
