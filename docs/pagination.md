### Пагинация

> Поле `sheetObject.pagination`

В общем случае ручное управление пагинации не требуется, логика инкапсулирована в компонентах `Sheet`.

```tsx
import { useSheet, Sheet } from '@UI/Sheet';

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
    defaultPageSize: 20, // Указываем размер страницы, количество загружаемых элементов за раз
  });

  // Актуальные значения лежат в полях указанных ниже
  // они могут быть использованы для отправки на бекенд
  console.log(sheetObject.pagination.state.range);

  return (
    <Sheet.Wrapper sheet={sheetObject}>
      {/* Используется контейнер для автоматического переключения пагинации */}
      <Sheet.InfiniteTable>
        {(row) => (
          <Sheet.Row>
            <Sheet.Cell columnId="user" />
          </Sheet.Row>
        )}
      </Sheet.InfiniteTable>
    </Sheet.Wrapper>
  );
};
```
