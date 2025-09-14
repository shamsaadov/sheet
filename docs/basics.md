### Основы

Модуль Sheet состоит из двух основных частей:

1. Хук useSheet
2. Объект Sheet

Импортируя их, можно создать таблицу:

```tsx
import { useSheet, Sheet } from '@UI/Sheet';

// Конфигурация колонок, более подробно в разделе Колонки
const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
  },
];

// Конфигурация списка, более подробно в разделе Список
const defaultList = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList,
  });

  return (
    // Необходимо передать созданный объект таблицы в компонент обертку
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

Со всеми компонентами таблицы можно ознакомиться посмотрев объект `Sheet` в исходном коде.
