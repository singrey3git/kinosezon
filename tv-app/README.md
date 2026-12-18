# «Киносезон» для Google TV

Оболочка: сайт kinosezon.org во весь экран, управление пультом (TV-режим сайта — `tv/tv.js`, `tv/tv.css`).

Сборка — GitHub Actions (`.github/workflows/tv-app.yml`) при изменениях в `tv-app/` или вручную.
Готовый файл: **https://kinosezon.org/tv.apk**.

Установка на проектор: приложение Downloader → адрес `kinosezon.org/tv.apk` → «Установить».

Постоянная подпись (чтобы новые версии ставились поверх старых): секреты репозитория
`TV_KEYSTORE_B64` (keystore PKCS12 в base64, alias `kinosezon`) и `TV_KEYSTORE_PASS`.
Без них каждая сборка подписана временным ключом — перед установкой новой версии старую нужно удалить.
