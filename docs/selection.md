### Выбор элементов

> Поле `sheetObject.selection`

Управляет состоянием selection у компонентов.
Selection у элементов происходит с указанием идентификатора строки.
В общем случае ручное управление состоянием выбора элементов не требуется, логика инкапсулирована в компонентах `Sheet`.

```tsx
import { useEffect } from 'react';
// Набор значений для поля selection, содержится в константе SELECTION_MODES
import { useSheet, Sheet, SELECTION_MODES } from '@UI/Sheet';

const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

const defaultList = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList,
    // Устанавливаем режим выбора элементов
    selectionMode: SELECTION_MODES.MULTIPLY,
  });

  // Актуальные значения лежат в полях указанных ниже
  // они могут быть использованы для отправки на бекенд
  console.log(sheetObject.selection.list);

  return (
    <>
      <Sheet.Wrapper sheet={sheetObject}>
        <Sheet.Table>
          {(row) => (
            <Sheet.Row>
              <Sheet.Cell columnId="user" />
            </Sheet.Row>
          )}
        </Sheet.Table>
      </Sheet.Wrapper>
    </>
  );
};
```
