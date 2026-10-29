# Глава 6 — тестирование backend

## Что выполнено

| Тема главы | Реализация |
| --- | --- |
| Проверка Spring-контекста | `CardatabaseApplicationTests` проверяет, что `CarController` создан и внедрён |
| CRUD репозитория владельцев | `OwnerRepositoryTest` проверяет сохранение, поиск по имени и удаление; `OwnerRepository` получил метод `findByFirstname` |
| Тестовая база данных | H2 подключается только во время тестов; `@DataJpaTest` использует её для JPA-тестов |
| JWT-аутентификация | `CarRestTest` отправляет `POST /login` с `admin/admin` через `MockMvc` и проверяет ответ `200` |
| Пример TDD | `MessageServiceTest` проверяет добавление сообщения; `MessageService` сохраняет его в списке и возвращает созданный объект |
| Gradle | `./gradlew test` запускает тесты; `./gradlew build` запускает тесты при сборке и создаёт JAR в `build/libs` |

Пример TDD из книги показан как иллюстрация и не является частью бизнес-функциональности приложения. Он реализован отдельно в `service.Message` и `service.MessageService`; опечатка `newMSg` из листинга исправлена на `newMsg`, чтобы пример компилировался.

## Запуск

```bash
./gradlew test
```

Интеграционные тесты используют H2 в памяти, поэтому для запуска тестов MariaDB и `.env` не нужны. `@DataJpaTest` поднимает JPA-срез, а тесты приложения подключают H2 через `@AutoConfigureTestDatabase`.

HTML-отчёт Gradle после запуска тестов находится в `build/reports/tests/test/index.html`.
