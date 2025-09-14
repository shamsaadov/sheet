import * as S from "./styles";

/** Контейнер для произвольного отображения табличных данных. Может быть использован внутри Sheet.Wrapper */
export const AnyContainer = ({ children }) => {
  return <S.Wrapper>{children}</S.Wrapper>;
};
