import { TextButton } from "@admiral-ds/react-ui";
import styled from "styled-components/macro";

export const FilterHeaderWrapper = styled.div`
  display: flex;
  height: 32px;
  background: ${(p) => p.theme.color["Neutral/Neutral 00"]};
`;

export const ExpandWrapper = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  justify-content: flex-end;
  align-items: center;
`;

export const FilterContentWrapper = styled.div`
  background: ${(p) => p.theme.color["Neutral/Neutral 00"]};
`;

export const FilterTitleWrapper = styled.div`
  padding-bottom: 16px;
  display: flex;
  justify-content: space-between;
`;

export const FilterActionsWrapper = styled.div`
  display: flex;
  column-gap: 20px;
  padding-top: 20px;
  padding-bottom: 16px;
`;

export const ChipsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`;

export const ClearButtonChipsWrapper = styled.div`
  padding-left: 16px;

  &:first-child {
    display: none;
  }
`;

export const TableToolsWrapper = styled.div`
  display: flex;
  align-items: center;
  column-gap: 12px;
`;

export const Divider = styled.div`
  height: 16px;
  border-right: 1px solid ${(p) => p.theme.color["Neutral/Neutral 20"]};
  margin: 0 12px;
`;

export const StyledTextButton = styled(TextButton)`
  margin-left: 8px;
`;

export const TitleWrapper = styled.div`
  margin: 0;
  display: flex;
  align-items: center;
  width: 100%;
`;
