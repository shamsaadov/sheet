import * as S from "./styles";

/** Компонент для размещения списка действий в строке. Может быть использован только в компонент Sheet.Row */
export const ActionList: React.FC = ({ children }) => {
  return <S.ActionListWrapper>{children}</S.ActionListWrapper>;
};
