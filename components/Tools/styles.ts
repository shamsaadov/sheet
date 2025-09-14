import styled from "styled-components/macro";

export const Menu = styled.div`
  background-color: ${(p) => p.theme.color["Neutral/Neutral 00"]};
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  border-radius: 5px;
  padding: 8px;
  width: fit-content;
  max-height: 450px;
  overflow: auto;
`;

export const MenuItem = styled.div<{
  children: React.ReactNode;
  key?: React.Key;
}>`
  padding: 8px 0;
`;

export const Wrapper = styled.div`
  display: flex;
  align-items: center;
`;
