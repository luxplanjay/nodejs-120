# Заняття 2 - Middleware у Express

- Що таке middleware та стек middleware
- Оголошення middlware функції `(req, req, next)`
- Метод `app.use()`
- Middleware для неіснуючих маршрутів
- Middleware обробки помилок з `(err, req, res, next)`
- Middleware із бібліотек:
  - Обробка JSON з `express.json()`
  - [cors](https://www.npmjs.com/package/cors)
  - [helmet](https://www.npmjs.com/package/helmet)
- Змінні оточення
  - [dotenv](https://www.npmjs.com/package/dotenv)
  - Прод та дев повідомлення в error middleware

<!-- порт не працює така помилка в postman Error:connect ECONNREFUSED 127.0.0.1:3000
коментую і лишаю просто змінну - працює -->
