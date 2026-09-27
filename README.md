# Full Stack Development

Лабораторные работы по книге *Full Stack Development with Spring Boot 3 and
React, Fourth Edition*. Сейчас приложение `cardatabase` выполнено до главы 3
включительно.

## Структура проекта

- `src/` — исходный код и тесты приложения;
- `labs/` — отдельные лабораторные работы;
- `Full-Stack-Development-with-Spring-Boot-3-and-React-4ed.pdf` — учебная книга.

### Лабораторные работы

- [Лабораторная №1](labs/lab-01/report.md) — настройка окружения и Spring Boot;
- [Лабораторная №2](labs/lab-02/report.md) — внедрение зависимостей;
- [Лабораторная №3](labs/lab-03/report.md) — JPA, CRUD и MariaDB.

Исходный код в `src/` соответствует итоговому состоянию лабораторной №3.

## Запуск

В проекте используется база MariaDB `cardb` и пользователь `root` с паролем
`root`. Сначала запустите базу в отдельном терминале:

```bash
nix develop
just db
```

Затем запустите приложение во втором терминале:

```bash
nix develop
just run
```

Встроенный сервер Tomcat доступен по адресу <http://localhost:8080>. При успешном
запуске в журнале появляется сообщение `Application started`.

Запуск тестов:

```bash
gradle test
```

Для запуска приложения и теста контекста требуется работающая MariaDB.
