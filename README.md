# Full Stack Development with Spring Boot 3 and React

Учебный проект по книге *Full Stack Development with Spring Boot 3 and React, Fourth Edition*. В репозитории находятся Spring Boot приложение `cardatabase` и frontend React, созданный в главе 7.

## Прогресс

| Глава | Что есть в проекте |
| --- | --- |
| 1 | Проект Spring Boot и запуск приложения |
| 2 | Внедрение зависимостей через Spring |
| 3 | Сущности `Car` и `Owner`, репозитории Spring Data JPA, работа с MariaDB |
| 4 | REST контроллер, CRUD и поиск через Spring Data REST, документация OpenAPI |
| 5 | Пользователи в базе, Spring Security, вход с JWT, защищённый API и CORS |
| 6 | JUnit-тесты контекста, репозитория владельцев и JWT-входа; пример TDD для сервиса сообщений |
| 7 | Среда frontend: Node.js/npm, React на Vite 4.3, запуск и изменение заголовка на `Hello React`; инструкции по VS Code и React Developer Tools |

Материалы описывают итоговое состояние backend после главы 6 и frontend после главы 7, а не отдельные снимки кода после каждой главы.

## Структура

```text
docs/
  chapter-05.md        Шаги и проверка главы 5
  chapter-06.md        Тесты и проверка главы 6
  chapter-07.md        Настройка frontend и практическая часть главы 7
  development.md       Инструкция для разработки
  reference/            PDF книги
frontend/               React-приложение на Vite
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

В Swagger UI для `POST /api/cars` показан пример из книги. После главы 5 этот запрос требует JWT, описанный ниже. Поля `id` и `owner` в теле не нужны:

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

## Авторизация (глава 5)

Для учебного примера при запуске создаются пользователи `user/user` и `admin/admin`. Пароли хранятся в базе в виде bcrypt-хэшей, а `/api/appUsers` не публикуется. Все запросы к данным требуют JWT. Оба пользователя могут читать API, но создание, изменение и удаление доступны только роли `ADMIN`. Получите токен через `POST /login`:

```bash
curl -i -X POST http://localhost:8080/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"user","password":"user"}'
```

Скопируйте значение заголовка `Authorization: Bearer <токен>` из ответа и передавайте его с последующими запросами:

```bash
curl http://localhost:8080/api/cars \
  -H 'Authorization: Bearer <токен>'
```

Без токена и при неверных учётных данных сервер отвечает `401 Unauthorized`. Токен действует один день и перестаёт работать после перезапуска приложения, поскольку ключ в этом учебном примере создаётся заново при старте. Swagger UI и `/api-docs` доступны для просмотра без входа; защищённые операции проверяйте через Postman или cURL с JWT.

Разделы книги о правилах доступа по ролям и OAuth2 объясняют возможные варианты, но не добавляют их в итоговое приложение главы 5.

Краткая карта шагов главы и проверок: [глава 5](docs/chapter-05.md).

Тесты и краткое описание реализации: [глава 6](docs/chapter-06.md).

Настройка и запуск React-приложения: [глава 7](docs/chapter-07.md).
