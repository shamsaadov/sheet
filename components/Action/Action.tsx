import { useMemo } from "react";
import { IconButton, IconButtonProps } from "@admiral-ds/react-ui";

type Props = {
  /** Иконка действия */
  icon: IconButtonProps["children"];
  /** Обработчик события по клику на иконку действия */
  onClick: () => void;
};

/** Компонент действия в строке. Может быть использован только в компоненте Sheet.ActionList */
export const Action: React.FC<Props> = ({ icon, onClick }) => {
  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation();
    onClick();
  };

  return useMemo(
    () => (
      <IconButton dimension="s" onClick={handleClick} className="sheet_action">
        {icon}
      </IconButton>
    ),
    []
  );
};
