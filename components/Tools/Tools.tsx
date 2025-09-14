import { IconButton, CheckboxField } from "@admiral-ds/react-ui";
import { SystemSettingsOutline } from "@admiral-ds/icons";

import { useGetSheetContext } from "../../hooks/sheet";

import * as S from "./styles";

import { Tooltip } from "@UI/Overlays/Tooltip";

export const Tools = () => {
  const {
    columns: { list, onChangeVisibility, idsOfVisibleColumns },
  } = useGetSheetContext();

  return (
    <Tooltip.Container mode="click" appearance="light">
      <Tooltip.Trigger>
        {({ triggerRef, onToggle }) => (
          <IconButton
            dimension="s"
            ref={triggerRef as any as React.MutableRefObject<HTMLButtonElement>}
            onClick={onToggle}
            data-test-id="settings_button"
          >
            <SystemSettingsOutline />
          </IconButton>
        )}
      </Tooltip.Trigger>
      <Tooltip.Content showCopyButton={false}>
        {list.map((column) => (
          <S.MenuItem data-test-id="table_settings_menu_item" key={column.id}>
            <CheckboxField
              checked={column.visible}
              onChange={() => onChangeVisibility(column.id, column.visible)}
              name={column.name}
              dimension="s"
              disabled={idsOfVisibleColumns.length === 1 && column.visible}
              data-test-id="table_settings_menu_item_checkbox"
            >
              {column.name}
            </CheckboxField>
          </S.MenuItem>
        ))}
      </Tooltip.Content>
    </Tooltip.Container>
  );
};
