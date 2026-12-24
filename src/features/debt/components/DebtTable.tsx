import Table from "@/components/common/Table";
import type { DebtBasicInfoResponseDTO } from "@/types/services/debt";
import EditDebtButton from "./EditDebtButton";

interface DebtTableProps {
  debts: DebtBasicInfoResponseDTO[];
}

const COLUMNS = [
  { key: "description", label: "Description" },
  { key: "debtType", label: "Type" },
  { key: "status", label: "Status" },
  { key: "amount", label: "Amount" },
  { key: "totalPaid", label: "Total Paid" },
  { key: "totalAdjustments", label: "Adjustments" },
  { key: "currentBalance", label: "Balance" },
  { key: "startDate", label: "Start Date" },
  { key: "dueDate", label: "Due Date" },
  {
    key: "isActive",
    label: "State",
    render: (value: unknown) =>
      value === true ? (
        <span className="inline-flex items-center rounded-md bg-green-400/10 px-2 py-1 text-xs font-medium text-green-400 inset-ring inset-ring-green-500/20">
          Active
        </span>
      ) : (
        <span className="inline-flex items-center rounded-md bg-red-400/10 px-2 py-1 text-xs font-medium text-red-400 inset-ring inset-ring-red-500/20">
          Inactive
        </span>
      ),
  },
];

const DebtTable = ({ debts }: DebtTableProps) => (
  <Table
    columns={COLUMNS}
    data={debts}
    actionComponent={(row) => <EditDebtButton id={row.id} />}
    getRowKey={(row) => row.id}
  />
);

export default DebtTable;
