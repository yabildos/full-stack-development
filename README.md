# Full Stack Development with Spring Boot 3 and React

Учебный проект по книге *Full Stack Development with Spring Boot 3 and React, Fourth Edition*. Сейчас в репозитории находится приложение `cardatabase` с материалом до главы 4 включительно.

## Прогресс

| Глава | Что есть в проекте |
| --- | --- |
| 1 | Проект Spring Boot и запуск приложения |
| 2 | Внедрение зависимостей через Spring |
| 3 | Сущности `Car` и `Owner`, репозитории Spring Data JPA, работа с MariaDB |
| 4 | REST контроллер, CRUD и поиск через Spring Data REST, документация OpenAPI |

Отдельных отчётов по лабораторным работам в репозитории пока нет. Исходный код отражает итоговое состояние главы 4, а не отдельные снимки после каждой главы.

## Структура

```text
docs/
  development.md       Инструкция для разработки
  reference/            PDF книги
gradle/wrapper/         Gradle Wrapper
src/main/               Код и настройки приложения
src/test/               Тесты
```

Файлы Gradle, Nix и `just` находятся в корне, где их ожидают соответствующие инструменты. Книга: [PDF](docs/reference/Full-Stack-Development-with-Spring-Boot-3-and-React-4ed.pdf).

## Запуск

Понадобятся Java 17 и MariaDB с базой `cardb`. Скопируйте `.env.example` в `.env` и укажите `DB_URL`, `DB_USER` и `DB_PASSWORD` для своей базы. Загрузите переменные через `direnv allow` или экспортируйте их вручную. Файл `.env` не отслеживается Git.

В окружении Nix команды запускаются так:

```bash
nix develop
just run
```

Приложение запускается на <http://localhost:8080>. Проверка сборки и тестов:

```bash
just build
```

Для запуска приложения и теста контекста требуется доступная MariaDB. Дополнительные команды описаны в [инструкции для разработки](docs/development.md).

## REST API

- `GET /cars` — список машин в JSON.
- `/api` — список ресурсов Spring Data REST.
- `/api/cars` и `/api/owners` — чтение, создание, обновление и удаление записей.
- `/api/cars/search` — доступные запросы поиска, например `/api/cars/search/findByBrand?brand=Ford`.
- `/api-docs` — описание OpenAPI; `/swagger-ui.html` — интерактивная документация.

### Пример из главы 4

В Swagger UI для `POST /api/cars` показан пример из книги. Поля `id` и `owner` в этом запросе не нужны:

```json
{
  "brand": "Toyota",
  "model": "Corolla",
  "color": "silver",
  "registrationNumber": "BBA-3122",
  "modelYear": 2023,
  "price": 38000
}
```

Успешный ответ — `201 Created`. ID новой машины возьмите из заголовка `Location`. Для `PATCH /api/cars/{id}` отправьте только изменяемое поле:

```json
{"color": "white"}
```

Владелец — отдельная связь, а не строка с именем. Как в книге, назначьте существующего владельца запросом `PUT /api/cars/{id}/owner` с `Content-Type: text/uri-list` и телом `http://localhost:8080/api/owners/1`. После этого проверьте связь через `GET /api/cars/{id}/owner`.
