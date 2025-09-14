### Сортировка

> Поле `sheetObject.sort`

Управляет сортировкой и ее направлением.
Сортировка выполняется по одной колонке.
В общем случае ручное управление сортировкой не требуется, логика инкапсулирована в компонентах `Sheet`.

```tsx
// Набор значений для поля sort, содержится в константе SORT_DIRECTIONS
import { useSheet, Sheet, SORT_DIRECTIONS } from '@UI/Sheet';

const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
    sortable: true, // Включаем возможность сортировки у колонки
  },
];

const defaultList = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList,
    // Есть возможность задать стартовое значение сортировки
    defaultSort: {
      column: 'name',
      direction: SORT_DIRECTIONS.ASC,
    },
  });

  // Актуальные значения лежат в полях указанных ниже
  // они могут быть использованы для отправки на бекенд или для реализации локальной сортирвки
  console.log(sheetObject.sort.column, sheetObject.sort.direction);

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
