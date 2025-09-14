import { SheetContext } from "../../hooks/sheet";

import * as S from "./styles";

type SheetWrapperProps = {
  /** Используется для растягивания таблицы по всей доступной высоте блока */
  fluid?: boolean;
  /** Объект таблицы созданный с помощью useSheet */
  sheet: any;
  children: React.ReactNode;
};

/** Компонент для создания обертки таблицы, содержит контекст для внутренних компонентов и определение Layout таблицы */
export const Wrapper: React.FC<SheetWrapperProps> = ({
  children,
  sheet,
  fluid,
}) => (
  <SheetContext.Provider value={sheet}>
    {fluid ? (
      <S.FluidContainer>
        <S.FluidContent>{children}</S.FluidContent>
      </S.FluidContainer>
    ) : (
      <S.Wrapper>{children}</S.Wrapper>
    )}
  </SheetContext.Provider>
);
