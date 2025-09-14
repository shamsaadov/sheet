import { T as Typo } from "@admiral-ds/react-ui";
import { ReactComponent as HelpOutline } from "@admiral-ds/icons/build/service/HelpOutline.svg";

import * as S from "./styles";

import { useGetSheetContext } from "@UI/Sheet/hooks/sheet";
import { Tooltip } from "@UI/Overlays/Tooltip";

type Props = {
  /** Заголовок таблицы */
  text: string | React.ReactNode;
  /** Ключ подсказки */
  hintKey?: string;
};

/** Компонент заголовка в разделе фильтров. Может быть использован внутри Sheet.Filter.Container   */
export const Title: React.FC<Props> = ({ text, hintKey }) => {
  const { hints } = useGetSheetContext();
  const hintText = hintKey ? hints?.[hintKey] : null;

  return (
    <S.Wrapper>
      <Typo font="Subtitle/Subtitle 2" color="Neutral/Neutral 90">
        {text}
      </Typo>
      {hintText ? (
        <Tooltip.Container>
          <Tooltip.Trigger>
            {({ triggerRef, onToggle }) => (
              <S.IconWrapper onClick={onToggle}>
                <HelpOutline
                  height={20}
                  width={20}
                  ref={
                    triggerRef as any as React.MutableRefObject<SVGSVGElement>
                  }
                />
              </S.IconWrapper>
            )}
          </Tooltip.Trigger>
          <Tooltip.Content>{hintText}</Tooltip.Content>
        </Tooltip.Container>
      ) : null}
    </S.Wrapper>
  );
};
