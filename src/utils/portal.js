import portalData from '../../mock-system-data.json';

const SESSION_KEY = portalData.auth.storageKey || 'inspection.portal.session';
const NAV_KEY = 'inspection.portal.navigation';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createPlaceholderPage(pageId, fallback) {
  const pageTitle = fallback.pageTitle || pageId;
  const sectionTitle = fallback.sectionTitle || '系统页面';

  return {
    pageType: 'overview',
    badge: pageTitle,
    title: pageTitle,
    subtitle: sectionTitle + '模块已完成框架搭建，可继续按 json 扩展内容。',
    metrics: [
      { label: '菜单层级', value: '3', unit: '级' },
      { label: '当前模块', value: '前端已就绪', unit: '' },
      { label: '数据来源', value: '本地 JSON', unit: '' }
    ],
    panels: [
      {
        title: '扩展说明',
        subtitle: '后续只需补充 mock-system-data.json',
        items: [
          {
            label: '当前页面',
            value: pageTitle,
            hint: '当前页面已经接入若依风格的路由结构和统一布局。',
            tone: 'primary'
          },
          {
            label: '扩展方式',
            value: '增加 pages 节点',
            hint: '可继续补表格列、筛选项、概览指标或告警数据。',
            tone: 'info'
          }
        ]
      }
    ]
  };
}

export function getPortalConfig() {
  return clone(portalData);
}

export function getPageConfig(pageId, fallback = {}) {
  const target = portalData.pages[pageId];
  if (target) {
    return clone(target);
  }

  return createPlaceholderPage(pageId, fallback);
}

export function authenticateUser(username, password) {
  const account = String(username || '').trim();
  const token = String(password || '').trim();
  const user = (portalData.auth.users || []).find(
    (item) => item.username === account && item.password === token
  );

  return user ? clone(user) : null;
}

export function getSession() {
  if (typeof window === 'undefined') {
    return null;
  }

  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function hasSession() {
  return Boolean(getSession());
}

export function saveSession(user) {
  if (typeof window === 'undefined') {
    return;
  }

  const payload = {
    username: user.username,
    name: user.name,
    role: user.role,
    station: user.station,
    loginAt: new Date().toISOString()
  };

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
}

export function clearSession() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(SESSION_KEY);
  window.localStorage.removeItem(NAV_KEY);
}

export function getNavPreference() {
  if (typeof window === 'undefined') {
    return null;
  }

  const raw = window.localStorage.getItem(NAV_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    window.localStorage.removeItem(NAV_KEY);
    return null;
  }
}

export function saveNavPreference(preference) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(NAV_KEY, JSON.stringify(preference));
}
