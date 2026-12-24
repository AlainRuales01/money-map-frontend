import { useEffect } from "react";
import { useAlert } from "@/components/context/AlertContext";
import { getApiResponseMessageError } from "@/utils/moneyMapApiUtil";
import { useDebtUpdateInfoQuery } from "../hooks/useDebtHooks";
import EditDebtForm from "./EditDebtForm";

const EditDebtModal = ({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) => {
  const query = useDebtUpdateInfoQuery({ id });
  const { showAlert } = useAlert();

  useEffect(() => {
    if (query.isError) {
      showAlert(getApiResponseMessageError(query.error), "error");
      onClose();
    }
  }, [query.isError, query.error, showAlert, onClose]);

  if (query.isLoading || query.isError || !query.data) return null;

  return <EditDebtForm debt={query.data} onClose={onClose} />;
};

export default EditDebtModal;
