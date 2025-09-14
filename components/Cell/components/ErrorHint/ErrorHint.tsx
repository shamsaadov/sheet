import { ReactComponent as ErrorOutline } from "@admiral-ds/icons/build/service/ErrorOutline.svg";

import * as S from "./styles";

import { Tooltip } from "@UI/Overlays/Tooltip";

type Props = {
  text: string;
};

export const ErrorHint = ({ text }: Props) => (
  <Tooltip.Container appearance="light" mode="click">
    <Tooltip.Trigger>
      {({ onShow, triggerRef }) => (
        <>
          <S.StyledIconPlacement
            onClick={(e) => {
              e?.stopPropagation();
              onShow();
            }}
            // @ts-ignore
            ref={triggerRef}
            dimension="mSmall"
          >
            <ErrorOutline />
          </S.StyledIconPlacement>
          <Tooltip.Content showCopyButton={false}>{text}</Tooltip.Content>
        </>
      )}
    </Tooltip.Trigger>
  </Tooltip.Container>
);
