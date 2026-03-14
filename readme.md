# Data Processing CLI

## Description

**Data Processing CLI** — это интерактивное консольное приложение на **Node.js**, предназначенное для навигации по файловой системе и выполнения различных операций обработки данных.

Программа работает как **REPL-интерфейс (Read–Eval–Print Loop)**: после запуска она постоянно ожидает команды пользователя, выполняет их и выводит результат.

Основная цель проекта — объединить несколько ключевых возможностей Node.js:

* работа с файловой системой
* обработка данных через **Streams API**
* криптографические операции
* параллельная обработка через **Worker Threads**

Приложение должно эффективно работать даже с **очень большими файлами**, поэтому операции чтения и записи выполняются потоково, без загрузки всего файла в память.

---

# Features

CLI поддерживает следующие группы команд.

## Navigation commands

Команды навигации по файловой системе:

| Command     | Description                                       |
| ----------- | ------------------------------------------------- |
| `up`        | перейти на уровень выше                           |
| `cd <path>` | перейти в указанную директорию                    |
| `ls`        | показать список файлов и папок текущей директории |

---

## Data processing commands

### CSV / JSON conversion

| Command                                      | Description               |
| -------------------------------------------- | ------------------------- |
| `csv-to-json --input <file> --output <file>` | конвертировать CSV в JSON |
| `json-to-csv --input <file> --output <file>` | конвертировать JSON в CSV |

---

### File analysis

| Command                | Description                                |
| ---------------------- | ------------------------------------------ |
| `count --input <file>` | подсчитать строки, слова и символы в файле |

---

### Hashing

| Command                                  | Description                                  |
| ---------------------------------------- | -------------------------------------------- |
| `hash --input <file>`                    | вычислить хеш файла                          |
| `hash --input <file> --algorithm <algo>` | указать алгоритм (`sha256`, `md5`, `sha512`) |
| `hash --input <file> --save`             | сохранить хеш рядом с файлом                 |

---

### Hash verification

| Command                                         | Description        |
| ----------------------------------------------- | ------------------ |
| `hash-compare --input <file> --hash <hashFile>` | сравнить хеш файла |

---

### Encryption

| Command                                                        | Description       |
| -------------------------------------------------------------- | ----------------- |
| `encrypt --input <file> --output <file> --password <password>` | зашифровать файл  |
| `decrypt --input <file> --output <file> --password <password>` | расшифровать файл |

Шифрование выполняется алгоритмом **AES-256-GCM**.

---

### Log analysis

| Command                                    | Description               |
| ------------------------------------------ | ------------------------- |
| `log-stats --input <file> --output <file>` | анализ большого лог-файла |

Для ускорения обработки используются **Worker Threads**, которые параллельно анализируют части файла.

---

# Technical Requirements

* Node.js **v24+**
* запрещено использовать сторонние библиотеки
* все операции с файлами выполняются через **Streams API**
* используется асинхронный API Node.js
* приложение работает как **интерактивный CLI**

---

# Project Structure

```
src/
  main.js          — entry point, sets up REPL, handles navigation state
  repl.js          — REPL handler, command parsing and dispatching
  navigation.js    — navigation commands (up, cd, ls)

  commands/
    csvToJson.js   — csv-to-json command handler
    jsonToCsv.js   — json-to-csv command handler
    count.js       — count command handler
    hash.js        — hash command handler
    hashCompare.js — hash-compare command handler
    encrypt.js     — encrypt command handler
    decrypt.js     — decrypt command handler
    logStats.js    — log-stats command handler

  workers/
    logWorker.js   — worker thread for log-stats command
    
  utils/
    pathResolver.js  — resolve paths relative to current working directory
    argParser.js     — parse command line arguments
```

---

# Installation

```bash
npm install
```

---

# Run

Запуск CLI:

```bash
npm run start
```

После запуска приложение выводит приветственное сообщение и текущую директорию.

Пример:

```
Welcome to Data Processing CLI!
You are currently in /home/user
>
```

---

# Exit

Завершить работу можно:

```
.exit
```

или сочетанием клавиш:

```
Ctrl + C
```

После выхода приложение выводит сообщение:

```
Thank you for using Data Processing CLI!
```

---

# Learning Goals

Этот проект позволяет освоить ключевые возможности Node.js:

* Streams API
* File System API
* Crypto API
* Worker Threads
* создание CLI-приложений
* архитектуру модульных Node.js приложений
