// js/store.js — единое хранилище поверх localStorage
// Подключать ПЕРВЫМ на всех страницах (до auth-guard.js и inline-скриптов).
// При переходе на реальный бэкенд достаточно поменять тела функций —
// страницы ходят только через window.Store.
(function (global) {
  'use strict';

  const KEYS = {
    USERS:       'ad_users',        // [{email, pass, fullName, group, role, createdAt}]
    SESSION:     'ad_session',      // {email, role, fullName, group, loginAt}
    RESULTS:     'ad_results',      // {email: {unitId: {...}}}
    ASSIGNMENTS: 'ad_assignments'   // {'__all__': {unitId: true}, 'ИС-5-23': {...}}
  };

  // Демо-код для регистрации преподавателя.
  // На реальном сервере проверка должна происходить на бэке.
  const TEACHER_CODE = 'TEACHER-2026';

  // Специальный ключ для глобальных назначений (преподаватель ведёт все группы).
  const ALL_KEY = '__all__';

  // ---------- низкоуровневые ----------
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('[Store] read error', key, e);
      return fallback;
    }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch (e) { console.warn('[Store] write error', key, e); }
  }
  function normEmail(email) { return String(email || '').trim().toLowerCase(); }

  // ============================================================
  //  ПОЛЬЗОВАТЕЛИ
  // ============================================================
  function getUsers() { return read(KEYS.USERS, []); }
  function saveUsers(users) { write(KEYS.USERS, users); }

  function findUser(email) {
    const e = normEmail(email);
    return getUsers().find(u => u.email === e) || null;
  }

  function registerUser({ email, pass, fullName, group, role, adminCode }) {
    email = normEmail(email);
    role  = role || 'student';

    if (!email)  return { ok: false, error: 'Введите email' };
    if (!pass)   return { ok: false, error: 'Введите пароль' };
    if (pass.length < 4) return { ok: false, error: 'Пароль слишком короткий (минимум 4 символа)' };
    if (findUser(email)) return { ok: false, error: 'Пользователь с таким email уже существует' };

    // ФИО обязательно для всех ролей
    if (!fullName || !String(fullName).trim()) {
      return { ok: false, error: 'Введите ФИО' };
    }

    // Группа обязательна ТОЛЬКО студенту.
    // Преподаватель ведёт все группы — поле group ему не нужно.
    if (role === 'student' && !group) {
      return { ok: false, error: 'Выберите группу' };
    }

    // Код администратора — только для преподавателя
    if (role === 'teacher' && adminCode !== TEACHER_CODE) {
      return { ok: false, error: 'Неверный код администратора' };
    }

    const user = {
      email,
      pass,                              // TODO: на сервере — хешировать
      fullName: String(fullName).trim(),
      group: role === 'student' ? (group || null) : null,
      role,
      createdAt: new Date().toISOString()
    };
    const users = getUsers();
    users.push(user);
    saveUsers(users);
    return { ok: true, user };
  }

  function login(email, pass, role) {
    email = normEmail(email);
    const u = findUser(email);
    if (!u)              return { ok: false, error: 'Пользователь не найден' };
    if (u.pass !== pass) return { ok: false, error: 'Неверный пароль' };
    if (role && u.role !== role) {
      return {
        ok: false,
        error: `Вы зарегистрированы как «${u.role === 'teacher' ? 'преподаватель' : 'студент'}». Выберите верную роль.`
      };
    }
    const session = {
      email: u.email,
      role: u.role,
      fullName: u.fullName,
      group: u.group,
      loginAt: new Date().toISOString()
    };
    write(KEYS.SESSION, session);
    return { ok: true, user: u, session };
  }

  function logout() {
    try { localStorage.removeItem(KEYS.SESSION); } catch (e) {}
  }

  function getSession() { return read(KEYS.SESSION, null); }

  // Защита страниц: вернёт сессию или сделает редирект.
  function requireRole(role) {
    const s = getSession();
    if (!s) {
      location.replace('auth.html');
      return null;
    }
    if (role && s.role !== role) {
      location.replace(s.role === 'teacher' ? 'teacher-dashboard.html' : 'student-dashboard.html');
      return null;
    }
    return s;
  }

  // Возвращает список студентов.
  // - если group == null / undefined → ВСЕ студенты (преподаватель ведёт все группы)
  // - если указана группа → только студенты этой группы
  function getStudentsByGroup(group) {
    const all = getUsers().filter(u => u.role === 'student');
    if (!group) return all;
    return all.filter(u => u.group === group);
  }

  // ============================================================
  //  РЕЗУЛЬТАТЫ ПО ЮНИТАМ
  // ============================================================
  function getAllResults() { return read(KEYS.RESULTS, {}); }

  function getUserResults(email) {
    const all = getAllResults();
    return all[normEmail(email)] || {};
  }

  function getUnitResult(email, unitId) {
    return getUserResults(email)[unitId] || null;
  }

  // data = { score, grade, correct, total, tasks }
  function saveUnitResult(email, unitId, data) {
    email = normEmail(email);
    const all = getAllResults();
    if (!all[email]) all[email] = {};

    const prev = all[email][unitId] || null;
    const now  = new Date().toISOString();
    const score = Math.round(Number(data.score) || 0);

    all[email][unitId] = {
      score,
      grade:     data.grade,
      correct:   data.correct,
      total:     data.total,
      tasks:     data.tasks || null,
      attempts:  (prev ? prev.attempts : 0) + 1,
      bestScore: Math.max(score, prev ? (prev.bestScore || 0) : 0),
      updatedAt: now,
      history:   (prev && Array.isArray(prev.history) ? prev.history : []).concat([{
        score,
        grade: data.grade,
        date:  now
      }])
    };
    write(KEYS.RESULTS, all);
    return all[email][unitId];
  }

  // ============================================================
  //  НАЗНАЧЕНИЯ (преподаватель)
  //  Преподаватель ведёт все группы — назначения по умолчанию глобальные.
  //  Но сохраняем возможность назначать по конкретной группе (на будущее).
  // ============================================================
  function getAssignments() { return read(KEYS.ASSIGNMENTS, {}); }

  // group == null → глобальные назначения (все студенты)
  // group = 'ИС-5-23' → назначения для группы
  function getGroupAssignments(group) {
    const all = getAssignments();
    if (!group) return all[ALL_KEY] || {};
    return all[group] || {};
  }

  // setAssignment(null, unitId, on) — назначить всем студентам
  // setAssignment('ИС-5-23', unitId, on) — назначить конкретной группе
  function setAssignment(group, unitId, on) {
    const key = group || ALL_KEY;
    const all = getAssignments();
    if (!all[key]) all[key] = {};
    if (on) all[key][unitId] = true;
    else    delete all[key][unitId];
    write(KEYS.ASSIGNMENTS, all);
  }

  // ============================================================
  //  УТИЛИТЫ
  // ============================================================
  function gradeFromScore(score) {
    if (score >= 90) return 5;
    if (score >= 75) return 4;
    if (score >= 50) return 3;
    return 2;
  }

  function initials(name) {
    return String(name || '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(w => w[0] || '')
      .join('')
      .toUpperCase();
  }

  // ---------- Экспорт ----------
  global.Store = {
    // users
    getUsers, findUser, registerUser, login, logout,
    getSession, requireRole, getStudentsByGroup,
    // results
    getAllResults, getUserResults, getUnitResult, saveUnitResult,
    // assignments
    getAssignments, getGroupAssignments, setAssignment,
    // utils
    gradeFromScore, initials,
    // debug
    _keys: KEYS,
    _teacherCode: TEACHER_CODE,
    _allKey: ALL_KEY
  };
})(window);