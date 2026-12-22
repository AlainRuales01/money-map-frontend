import Modal from "@/components/common/Modal";
import { useState } from "react";
import EditDebtModal from "./EditDebtModal";

const EditDebtButton = ({ id }: { id: string }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
      >
        Edit Debt
      </button>
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Edit Debt"
      >
        <EditDebtModal id={id} onClose={() => setShowModal(false)} />
      </Modal>
    </div>
  );
};

export default EditDebtButton;
