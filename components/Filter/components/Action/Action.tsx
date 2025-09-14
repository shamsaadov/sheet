import { IconButton } from "@admiral-ds/react-ui";

type Props = {
  /** Иконка для отображения рядом с текстом */
  icon?: React.ReactNode;
  /** Обработчик действия по клику */
  onClick: () => void;
  /** Иконка в состоянии disabled */
  disabled?: boolean;
};

/** Компонент действия в разделе фильтров. Может использоваться для общих действий над всем списком.  Может быть использован внутри Sheet.Filter.Container   */
export const Action: React.FC<Props> = ({ icon, onClick, disabled }) => (
  <IconButton dimension="s" onClick={onClick} disabled={disabled}>
    {icon}
  </IconButton>
);
