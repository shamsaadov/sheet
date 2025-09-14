import styled from "styled-components/macro";
import { Checkbox } from "@admiral-ds/react-ui";

export const CheckboxCell = styled.div<{
  children: React.ReactNode;
  className?: string;
}>`
  padding: 0 10px;
  border-bottom: 1px solid ${(p) => p.theme.color["Neutral/Neutral 20"]};
  background: ${(p) => p.theme.color["Neutral/Neutral 00"]};
  display: flex;
  align-items: center;
  & > label > div {
    position: relative;
  }
  & > label {
    padding-left: 0;
  }
`;

export const CheckboxWrapper = styled(Checkbox)<{ isHide?: boolean }>`
  visibility: ${(p) => (p.isHide ? "hidden" : "visible")};
`;
