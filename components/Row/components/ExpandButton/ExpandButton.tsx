import { IconButton } from "@admiral-ds/react-ui";
import { ReactComponent as ChevronDownOutline } from "@admiral-ds/icons/build/system/ChevronDownOutline.svg";
import { ReactComponent as ChevronUpOutline } from "@admiral-ds/icons/build/system/ChevronUpOutline.svg";

import * as S from "./styles";

type Props = {
  isExpand: boolean;
  onClick: () => void;
};

export const ExpandButton: React.FC<Props> = ({ isExpand, onClick }) => {
  return (
    <S.Wrapper>
      <IconButton dimension="s" onClick={onClick}>
        {isExpand ? <ChevronUpOutline /> : <ChevronDownOutline />}
      </IconButton>
    </S.Wrapper>
  );
};
