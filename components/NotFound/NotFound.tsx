import { memo } from "react";
import { T as Typo } from "@admiral-ds/react-ui";

import * as S from "./styles";

export const NotFound = memo(() => {
  return (
    <S.CenteredDiv>
      <S.Content>
        <S.StyledIcon />
        <Typo font="Header/H6">Ничего не найдено</Typo>
        <Typo font="Body/Body 2 Long">Попробуйте ввести другой запрос.</Typo>
      </S.Content>
    </S.CenteredDiv>
  );
});

NotFound.displayName = "NotFound";
