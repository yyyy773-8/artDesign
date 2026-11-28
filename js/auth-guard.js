// js/auth-guard.js — защита страниц по роли
// Подключать после store.js, но ДО инлайн-скриптов страницы.
// Использование:
//   const session = Guard.protect('student');   // только студент
//   const session = Guard.protect('teacher');   // только преподаватель
//   const session = Guard.protect();            // любой авторизованный
// Если сессии нет / роль не та — сразу делает location.replace и
// возвращает null (скрипт страницы должен прерваться).
(function (global) {
  'use strict';

  if (!global.Store) {
    console.error('[Guard] Store не подключён. Добавьте <script src="js/store.js"></script> перед auth-guard.js');
    return;
  }

  function protect(role) {
    const s = Store.getSession();

    // 1. Не авторизован
    if (!s) {
      location.replace('auth.html');
      return null;
    }

    // 2. Роль не совпадает — отправляем в «свой» кабинет
    if (role && s.role !== role) {
      const target = s.role === 'teacher'
        ? 'teacher-dashboard.html'
        : 'student-dashboard.html';
      location.replace(target);
      return null;
    }

    return s;
  }

  global.Guard = { protect };
})(window);