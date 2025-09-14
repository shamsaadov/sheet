import { useState, MouseEvent, ReactNode } from "react";
import { IconButton } from "@admiral-ds/react-ui";
import { SystemDeleteOutline } from "@admiral-ds/icons";

import { ConfirmModal } from "@UI/Overlays/ConfirmModal";

type Props = {
  /** Заголовок передаваемый в модальное окно */
  title: string;
  /** Основное содержание передаваемое в модальное окно */
  content?: string | ReactNode;
  /** Действие для выполнения удаления */
  onSuccess: () => void;
};

export const Remove: React.FC<Props> = ({ title, content, onSuccess }) => {
  const [isModalOpen, setModalOpen] = useState(false);

  const handleOpenModal = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleConfirm = () => {
    onSuccess();
    setModalOpen(false);
  };

  return (
    <>
      <IconButton
        dimension="s"
        className="sheet_action"
        onClick={handleOpenModal}
      >
        <SystemDeleteOutline />
      </IconButton>
      <ConfirmModal
        title={title}
        content={content}
        isOpen={isModalOpen}
        onConfirm={handleConfirm}
        onClose={handleCloseModal}
      />
    </>
  );
};
