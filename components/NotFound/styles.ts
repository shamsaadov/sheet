import styled from "styled-components/macro";
import { DocumentsJpgSolid } from "@admiral-ds/icons";

export const CenteredDiv = styled.div`
  width: 100%;
  min-height: 150px;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Content = styled.div`
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  row-gap: 12px;
`;

export const StyledIcon = styled(DocumentsJpgSolid)`
  width: 40px;
`;
