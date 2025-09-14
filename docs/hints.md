### Хинты(Подсказки)

Хинты - это настройка позволяющуя выводить дополнительную информацию в колонках таблицы.
В общем случае ручное управление хинтами не требуется, логика инкапсулирована в компонентах `Sheet`.

```tsx
import { useSheet, Sheet } from '@UI/Sheet';

// Коллекция хинтов
const hints = {
  userName: 'Имя пользователя, которое он указал при регистрации',
};

const defaultColumns = [
  {
    id: 'user',
    name: 'Имя пользователя',
    visible: true,
    width: '20%',
    hintKey: 'userName', // Ключ по которому нужно получить значение из коллекции хинтов
  },
];

// Конфигурация списка, более подробно в разделе Список
const defaultList = [{ name: 'Kostya' }];

const Plans = () => {
  const sheetObject = useSheet({
    defaultColumns,
    defaultList,
    hints, // Передаем коллекцию хинтов в sheet
  });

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
