import styled from "styled-components/macro";

export const ActionListWrapper = styled.div<{
  children: React.ReactNode;
}>`
  position: sticky;
  border-bottom: 1px solid ${(p) => p.theme.color["Neutral/Neutral 20"]};
  right: 0;
  padding: 0 6px;
  column-gap: 6px;
  display: flex;
  align-items: center;
`;
