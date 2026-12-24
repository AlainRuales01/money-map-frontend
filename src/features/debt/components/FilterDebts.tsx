import { useEffect, useState } from "react";
import { useAlert } from "@/components/context/AlertContext";
import { getApiResponseMessageError } from "@/utils/moneyMapApiUtil";
import { useDebtTypeDropDownOptionsQuery } from "../hooks/useDebtHooks";

const DEBT_STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending" },
  { value: "PARTIALLY_PAID", label: "Partially Paid" },
  { value: "PAID", label: "Paid" },
  { value: "CANCELLED", label: "Cancelled" },
] as const;

interface FilterDebtsProps {
  onSearch: (
    description: string,
    debtType: string,
    status: string,
    startDate: string,
    endDate: string,
    onlyActive: boolean,
  ) => void;
}

const FilterDebts = ({ onSearch }: FilterDebtsProps) => {
  const [description, setDescription] = useState("");
  const [debtType, setDebtType] = useState("");
  const [status, setStatus] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [onlyActive, setOnlyActive] = useState(true);

  const { showAlert } = useAlert();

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

  return (
    <form
      className="flex flex-row flex-wrap gap-4 items-center"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(description, debtType, status, startDate, endDate, onlyActive);
      }}
    >
      <input
        type="date"
        aria-label="Start date"
        className="border border-gray-300 rounded-md py-2 px-4"
        value={startDate}
        onChange={(event) => setStartDate(event.target.value)}
      />
      <input
        type="date"
        aria-label="End date"
        className="border border-gray-300 rounded-md py-2 px-4"
        value={endDate}
        onChange={(event) => setEndDate(event.target.value)}
      />
      <input
        type="text"
        placeholder="Debt description..."
        className="border border-gray-300 rounded-md py-2 px-4"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <select
        aria-label="Debt Type"
        className="border border-gray-300 rounded-md py-2 px-4"
        value={debtType}
        onChange={(event) => setDebtType(event.target.value)}
      >
        <option value="">All debt types</option>
        {debtTypes.map((option) => (
          <option
            key={option.code}
            value={option.code}
            title={option.description}
          >
            {option.name}
          </option>
        ))}
      </select>
      <select
        aria-label="Status"
        className="border border-gray-300 rounded-md py-2 px-4"
        value={status}
        onChange={(event) => setStatus(event.target.value)}
      >
        <option value="">All statuses</option>
        {DEBT_STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="flex items-center gap-2 border border-gray-300 rounded-md py-2 px-4">
        <label htmlFor="onlyActiveDebts" className="cursor-pointer">
          Only active
        </label>
        <input
          id="onlyActiveDebts"
          type="checkbox"
          checked={onlyActive}
          onChange={(event) => setOnlyActive(event.target.checked)}
          className="cursor-pointer"
        />
      </div>
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
      >
        Search
      </button>
    </form>
  );
};

export default FilterDebts;
