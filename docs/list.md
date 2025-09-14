### Список

> Поле `sheetObject.list`

useSheet имеет внутреннее состояние списка и API для его управлением:

```tsx
import { useEffect } from 'react';
import { useSheet, Sheet } from '@UI/Sheet';

const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

const listValues = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList: [], // Передаем дефолтное значение списка
  });

  useEffect(() => {
    // Устанавливаем новое значение списка
    // Значение может быть установлено после загрузки списка из API.
    sheetObject.list.set(listValues);
  }, []);

  const handleAddRow = () => {
    // sheetObject.list предоставляет API для точечного управления элементами списка.6
    // Со всеми методами можно ознакомиться в исходном коде в файле '@UI/Sheet/hooks/sheet/list.ts'
    sheetObject.list.append(listValues);
  };

  return (
    <>
      <Sheet.Wrapper sheet={sheetObject}>
        <Sheet.Table>
          {/* В рендере элементы списка доступны в renderProp компонента Sheet.Table */}
          {(row) => (
            <Sheet.Row>
              <Sheet.Cell columnId="user">{row.name}</Sheet.Cell>
            </Sheet.Row>
          )}
        </Sheet.Table>
      </Sheet.Wrapper>
      <button onClick={handleAddRow}>Добавить строку</button>
    </>
  );
};
```
