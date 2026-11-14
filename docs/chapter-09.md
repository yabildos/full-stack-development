# Глава 9. Introduction to TypeScript

В главе 9 книга вводит TypeScript и показывает его применение в React. В проект добавлен рабочий пример в `frontend/src/TypeScriptDemo.tsx`.

## Что реализовано

- тип `Person` с обязательными и необязательными свойствами;
- union-типы `Fuel`/`NumberOfGears` и тип `Car` из примера главы;
- примитивы, inference, `unknown`, `any`, массивы, union-типы и optional chaining;
- типизированные функции с параметрами, возвращаемыми значениями и `void`;
- типизированные props React-компонента, optional props и callback props;
- типизированные `useState`, `ChangeEvent` и `FormEvent`;
- переиспользуемые типы в отдельном `frontend/src/types.ts`;
- `frontend/tsconfig.json` со строгой проверкой типов.

TypeScript-файлы React используют расширение `.tsx`, а обычные файлы с типами — `.ts`. JavaScript-код главы 8 разрешён через `allowJs`, поэтому переход можно делать постепенно.

## Проверка

```bash
cd frontend
npm run build
npx tsc --noEmit
```

Сборка Vite проверяет, что `.tsx` корректно компилируется, а `tsc` выполняет строгую проверку типов. Чтобы увидеть пример, запустите `npm run dev` и откройте секцию **Introduction to TypeScript**.

## Ответы на вопросы главы

1. TypeScript — строго типизированное расширение JavaScript, которое транспилируется в JavaScript.
2. Тип переменной задаётся через `let name: string` или выводится автоматически из начального значения.
3. Типы параметров и результата функции задаются после имени параметра и после скобок соответственно.
4. Тип props задаётся через `type` или `interface`, а тип state — через inference либо generic `useState<Type>`.
5. Для событий используются типы React, например `ChangeEvent<HTMLInputElement>` и `FormEvent<HTMLFormElement>`.
6. React-приложение создаётся через Vite с React TypeScript variant; исходные файлы используют `.tsx`, конфигурация — `tsconfig.json`.
