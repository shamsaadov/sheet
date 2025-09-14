import styled from "styled-components/macro";

export const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const IconWrapper = styled.div<{
  onClick?: () => void;
  children: React.ReactNode;
}>`
  cursor: pointer;
  display: flex;
`;
