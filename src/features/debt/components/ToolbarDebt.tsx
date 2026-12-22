import AddDebtButton from "./AddDebtButton";
import FilterDebts from "./FilterDebts";

interface ToolbarDebtProps {
  onSearch: (
    description: string,
    debtType: string,
    status: string,
    startDate: string,
    endDate: string,
    onlyActive: boolean,
  ) => void;
}

const ToolbarDebt = ({ onSearch }: ToolbarDebtProps) => (
  <div className="border-gray-300 py-4 justify-between flex gap-4">
    <FilterDebts onSearch={onSearch} />
    <AddDebtButton />
  </div>
);

export default ToolbarDebt;
