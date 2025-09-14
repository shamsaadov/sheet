### Обработчики

> Хук `useHandlers`

Обработчики созданы для инкапсуляции логики пользовательских сценариев, которые содержат несколько действий, например: Список загружен, добавление элемента списка и тд.

```tsx
import { useEffect } from "react";
// Импортируем коллекцию хуков useHandlers
import { useSheet, Sheet, useHandlers } from '@UI/Sheet';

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
  });

  // useHandlers требует инстанса объекта sheetObject.
  // В деструктуризации указываем необходимые обработчики.
  // Со всем списком обработчиков можно ознакомиться в директории:
  // `@UI/Sheet/hooks/handlers`
  const { onLoad } = useHandlers(sheetObject);

  useEffect(() => {
    // Пример использования обработчика.
    onLoad(defaultList, true);
  }, []);

  return (
    <Sheet.Wrapper sheet={sheetObject}>
      <Sheet.Table>
        {(row) => (
          <Sheet.Row>
            <Sheet.Cell columnId="user" />
          </Sheet.Row>
        )}
      </Sheet.Table>
    </Sheet.Wrapper>
  );
};
```