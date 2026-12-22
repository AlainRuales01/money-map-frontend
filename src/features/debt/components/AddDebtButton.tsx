import Modal from "@/components/common/Modal";
import { useState } from "react";
import AddDebtModal from "./AddDebtModal";

const AddDebtButton = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex justify-end items-center p-2">
      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
      >
        Add Debt
      </button>
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add Debt"
      >
        <AddDebtModal onClose={() => setShowModal(false)} />
      </Modal>
    </div>
  );
};

export default AddDebtButton;
