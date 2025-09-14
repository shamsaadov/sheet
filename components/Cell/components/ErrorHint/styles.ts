import { IconPlacement } from "@admiral-ds/react-ui";
import styled from "styled-components/macro";

export const StyledIconPlacement = styled(IconPlacement).attrs(({ theme }) => ({
  appearance: {
    iconColor: theme.color["Error/Error 60 Main"],
  },
}))`
  margin: 0;
  display: flex;
`;
