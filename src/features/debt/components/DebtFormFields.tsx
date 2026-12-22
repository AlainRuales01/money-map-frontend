import type { DebtTypeDropdownOptionDTO } from "@/types/services/debt";

interface DebtFormFieldsProps {
  description: string;
  amount: number;
  startDate: string;
  dueDate: string;
  debtType: string;
  debtTypes: DebtTypeDropdownOptionDTO[];
  isEditForm?: boolean;
  isModifiable?: boolean;
  financialTransactionDescription?: string | null;
  onChange: (field: string, value: string | number) => void;
}

const DebtFormFields = ({
  description,
  amount,
  startDate,
  dueDate,
  debtType,
  debtTypes,
  isEditForm = false,
  isModifiable = true,
  financialTransactionDescription,
  onChange,
}: DebtFormFieldsProps) => {
  const isReadOnly = isEditForm && !isModifiable;
  const inputClassName =
    "border border-gray-300 p-1 rounded mb-2 text-black disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed";

  return (
    <>
      {isReadOnly && (
        <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded p-2 mb-2">
          This debt cannot be modified.
        </p>
      )}
      {isEditForm && financialTransactionDescription && (
        <div className="mb-2">
          <label className="text-black pr-2 font-medium">
            Associated Transaction:
          </label>
          <span className="text-gray-700">{financialTransactionDescription}</span>
        </div>
      )}
      <div>
        <label htmlFor="description" className="text-black pr-2">
          Description
        </label>
        <input
          id="description"
          type="text"
          placeholder="Debt description"
          value={description}
          disabled={isReadOnly}
          onChange={(event) => onChange("description", event.target.value)}
          className={inputClassName}
        />
      </div>
      <div>
        <label htmlFor="debtType" className="text-black pr-2">
          Debt Type
        </label>
        <select
          id="debtType"
          value={debtType}
          disabled={isEditForm || isReadOnly}
          onChange={(event) => {
            if (isEditForm || isReadOnly) return;
            onChange("debtType", event.target.value);
          }}
          className={inputClassName}
        >
          <option value="">Select Debt Type</option>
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
      </div>
      <div>
        <label htmlFor="amount" className="text-black pr-2">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          min="0.01"
          value={amount}
          disabled={isReadOnly}
          onChange={(event) =>
            onChange("amount", parseFloat(event.target.value) || 0)
          }
          className={inputClassName}
        />
      </div>
      <div>
        <label htmlFor="startDate" className="text-black pr-2">
          Start Date
        </label>
        <input
          id="startDate"
          type="date"
          value={startDate}
          disabled={isReadOnly}
          onChange={(event) => onChange("startDate", event.target.value)}
          className={inputClassName}
        />
      </div>
      <div>
        <label htmlFor="dueDate" className="text-black pr-2">
          Due Date (Optional)
        </label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          disabled={isReadOnly}
          onChange={(event) => onChange("dueDate", event.target.value)}
          className={inputClassName}
        />
      </div>
    </>
  );
};

export default DebtFormFields;
