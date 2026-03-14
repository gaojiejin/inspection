import Vue from 'vue';
import VueRouter from 'vue-router';
import ParentView from '@/components/ParentView/index.vue';
import { getNavPreference, hasSession } from '@/utils/portal';
Vue.use(VueRouter);
const Layout = () => import('@/views/portal/index.vue');
const originalPush = VueRouter.prototype.push;
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((error) => error);
};
export const portalRoutes = [
      {
        path: 'digital-station',
        component: ParentView,
        name: 'DigitalStation',
        redirect: '/portal/digital-station/station-hub/station-overview',
        alwaysShow: true,
        meta: {
          title: '数字场站',
          icon: 'dashboard',
          requiresAuth: true,
          menuLevel: 'top'
        },
        children: [
        {
          path: 'station-hub',
          component: ParentView,
          name: 'DigitalStationStationHub',
          redirect: '/portal/digital-station/station-hub/station-overview',
          alwaysShow: true,
          meta: {
            title: '场站总览',
            icon: 'grid',
            requiresAuth: true
          },
          children: [
            {
              path: 'station-overview',
              name: 'DigitalStationStationHubStationOverview',
              component: () => import('@/views/portal/digital-station/station-hub/station-overview/index.vue'),
              meta: {
                title: '场站态势',
                icon: 'form',
                pageId: 'station-overview',
                requiresAuth: true
              }
            },
            {
              path: 'station-devices',
              name: 'DigitalStationStationHubStationDevices',
              component: () => import('@/views/portal/digital-station/station-hub/station-devices/index.vue'),
              meta: {
                title: '设备分布',
                icon: 'form',
                pageId: 'station-devices',
                requiresAuth: true
              }
            }
          ]
        }
        ]
      },
      {
        path: 'smart-inspection',
        component: ParentView,
        name: 'SmartInspection',
        redirect: '/portal/smart-inspection/uav-inspection/inspection-task',
        alwaysShow: true,
        meta: {
          title: '智能巡视',
          icon: 'video',
          requiresAuth: true,
          menuLevel: 'top'
        },
        children: [
        {
          path: 'uav-inspection',
          component: ParentView,
          name: 'SmartInspectionUavInspection',
          redirect: '/portal/smart-inspection/uav-inspection/inspection-plan',
          alwaysShow: true,
          meta: {
            title: '无人机巡视',
            icon: 'guide',
            requiresAuth: true
          },
          children: [
            {
              path: 'inspection-plan',
              name: 'SmartInspectionUavInspectionInspectionPlan',
              component: () => import('@/views/portal/smart-inspection/uav-inspection/inspection-plan/index.vue'),
              meta: {
                title: '巡视计划',
                icon: 'form',
                pageId: 'inspection-plan',
                requiresAuth: true
              }
            },
            {
              path: 'inspection-task',
              name: 'SmartInspectionUavInspectionInspectionTask',
              component: () => import('@/views/portal/smart-inspection/uav-inspection/inspection-task/index.vue'),
              meta: {
                title: '巡视任务',
                icon: 'form',
                pageId: 'inspection-task',
                requiresAuth: true
              }
            }
          ]
        },
        {
          path: 'quadruped-inspection',
          component: ParentView,
          name: 'SmartInspectionQuadrupedInspection',
          redirect: '/portal/smart-inspection/quadruped-inspection/quadruped-plan',
          alwaysShow: true,
          meta: {
            title: '四足机器狗巡视',
            icon: 'cpu',
            requiresAuth: true
          },
          children: [
            {
              path: 'quadruped-plan',
              name: 'SmartInspectionQuadrupedInspectionQuadrupedPlan',
              component: () => import('@/views/portal/smart-inspection/quadruped-inspection/quadruped-plan/index.vue'),
              meta: {
                title: '巡视计划',
                icon: 'form',
                pageId: 'quadruped-plan',
                requiresAuth: true
              }
            },
            {
              path: 'quadruped-task',
              name: 'SmartInspectionQuadrupedInspectionQuadrupedTask',
              component: () => import('@/views/portal/smart-inspection/quadruped-inspection/quadruped-task/index.vue'),
              meta: {
                title: '巡视任务',
                icon: 'form',
                pageId: 'quadruped-task',
                requiresAuth: true
              }
            }
          ]
        },
        {
          path: 'rail-inspection',
          component: ParentView,
          name: 'SmartInspectionRailInspection',
          redirect: '/portal/smart-inspection/rail-inspection/rail-plan',
          alwaysShow: true,
          meta: {
            title: '轨道机器人巡视',
            icon: 'connection',
            requiresAuth: true
          },
          children: [
            {
              path: 'rail-plan',
              name: 'SmartInspectionRailInspectionRailPlan',
              component: () => import('@/views/portal/smart-inspection/rail-inspection/rail-plan/index.vue'),
              meta: {
                title: '巡视计划',
                icon: 'form',
                pageId: 'rail-plan',
                requiresAuth: true
              }
            },
            {
              path: 'rail-task',
              name: 'SmartInspectionRailInspectionRailTask',
              component: () => import('@/views/portal/smart-inspection/rail-inspection/rail-task/index.vue'),
              meta: {
                title: '巡视任务',
                icon: 'form',
                pageId: 'rail-task',
                requiresAuth: true
              }
            }
          ]
        },
        {
          path: 'manual-inspection',
          component: ParentView,
          name: 'SmartInspectionManualInspection',
          redirect: '/portal/smart-inspection/manual-inspection/manual-plan',
          alwaysShow: true,
          meta: {
            title: '人工巡视',
            icon: 'user',
            requiresAuth: true
          },
          children: [
            {
              path: 'manual-plan',
              name: 'SmartInspectionManualInspectionManualPlan',
              component: () => import('@/views/portal/smart-inspection/manual-inspection/manual-plan/index.vue'),
              meta: {
                title: '巡视计划',
                icon: 'form',
                pageId: 'manual-plan',
                requiresAuth: true
              }
            },
            {
              path: 'manual-task',
              name: 'SmartInspectionManualInspectionManualTask',
              component: () => import('@/views/portal/smart-inspection/manual-inspection/manual-task/index.vue'),
              meta: {
                title: '巡视任务',
                icon: 'form',
                pageId: 'manual-task',
                requiresAuth: true
              }
            }
          ]
        },
        {
          path: 'realtime-inspection',
          component: ParentView,
          name: 'SmartInspectionRealtimeInspection',
          redirect: '/portal/smart-inspection/realtime-inspection/live-watch',
          alwaysShow: true,
          meta: {
            title: '实时巡视',
            icon: 'camera',
            requiresAuth: true
          },
          children: [
            {
              path: 'live-watch',
              name: 'SmartInspectionRealtimeInspectionLiveWatch',
              component: () => import('@/views/portal/smart-inspection/realtime-inspection/live-watch/index.vue'),
              meta: {
                title: '实时监看',
                icon: 'form',
                pageId: 'live-watch',
                requiresAuth: true
              }
            },
            {
              path: 'replay-center',
              name: 'SmartInspectionRealtimeInspectionReplayCenter',
              component: () => import('@/views/portal/smart-inspection/realtime-inspection/replay-center/index.vue'),
              meta: {
                title: '记录回放',
                icon: 'form',
                pageId: 'replay-center',
                requiresAuth: true
              }
            }
          ]
        }
        ]
      },
      {
        path: 'smart-recognition',
        component: ParentView,
        name: 'SmartRecognition',
        redirect: '/portal/smart-recognition/image-recognition/defect-recognition',
        alwaysShow: true,
        meta: {
          title: '智能识别',
          icon: 'search',
          requiresAuth: true,
          menuLevel: 'top'
        },
        children: [
        {
          path: 'image-recognition',
          component: ParentView,
          name: 'SmartRecognitionImageRecognition',
          redirect: '/portal/smart-recognition/image-recognition/defect-recognition',
          alwaysShow: true,
          meta: {
            title: '图像识别',
            icon: 'picture',
            requiresAuth: true
          },
          children: [
            {
              path: 'defect-recognition',
              name: 'SmartRecognitionImageRecognitionDefectRecognition',
              component: () => import('@/views/portal/smart-recognition/image-recognition/defect-recognition/index.vue'),
              meta: {
                title: '缺陷识别',
                icon: 'form',
                pageId: 'defect-recognition',
                requiresAuth: true
              }
            },
            {
              path: 'model-strategy',
              name: 'SmartRecognitionImageRecognitionModelStrategy',
              component: () => import('@/views/portal/smart-recognition/image-recognition/model-strategy/index.vue'),
              meta: {
                title: '模型策略',
                icon: 'form',
                pageId: 'model-strategy',
                requiresAuth: true
              }
            }
          ]
        }
        ]
      },
      {
        path: 'alarm-management',
        component: ParentView,
        name: 'AlarmManagement',
        redirect: '/portal/alarm-management/alarm-center-group/alarm-center',
        alwaysShow: true,
        meta: {
          title: '告警管理',
          icon: 'warning',
          requiresAuth: true,
          menuLevel: 'top'
        },
        children: [
        {
          path: 'alarm-center-group',
          component: ParentView,
          name: 'AlarmManagementAlarmCenterGroup',
          redirect: '/portal/alarm-management/alarm-center-group/alarm-center',
          alwaysShow: true,
          meta: {
            title: '告警中心',
            icon: 'bell',
            requiresAuth: true
          },
          children: [
            {
              path: 'alarm-center',
              name: 'AlarmManagementAlarmCenterGroupAlarmCenter',
              component: () => import('@/views/portal/alarm-management/alarm-center-group/alarm-center/index.vue'),
              meta: {
                title: '当前告警',
                icon: 'form',
                pageId: 'alarm-center',
                requiresAuth: true
              }
            },
            {
              path: 'rule-center',
              name: 'AlarmManagementAlarmCenterGroupRuleCenter',
              component: () => import('@/views/portal/alarm-management/alarm-center-group/rule-center/index.vue'),
              meta: {
                title: '告警规则',
                icon: 'form',
                pageId: 'rule-center',
                requiresAuth: true
              }
            }
          ]
        }
        ]
      },
      {
        path: 'maintenance-management',
        component: ParentView,
        name: 'MaintenanceManagement',
        redirect: '/portal/maintenance-management/order-center/work-orders',
        alwaysShow: true,
        meta: {
          title: '运维管理',
          icon: 'tool',
          requiresAuth: true,
          menuLevel: 'top'
        },
        children: [
        {
          path: 'order-center',
          component: ParentView,
          name: 'MaintenanceManagementOrderCenter',
          redirect: '/portal/maintenance-management/order-center/work-orders',
          alwaysShow: true,
          meta: {
            title: '工单中心',
            icon: 'tickets',
            requiresAuth: true
          },
          children: [
            {
              path: 'work-orders',
              name: 'MaintenanceManagementOrderCenterWorkOrders',
              component: () => import('@/views/portal/maintenance-management/order-center/work-orders/index.vue'),
              meta: {
                title: '运维工单',
                icon: 'form',
                pageId: 'work-orders',
                requiresAuth: true
              }
            },
            {
              path: 'maintenance-plan',
              name: 'MaintenanceManagementOrderCenterMaintenancePlan',
              component: () => import('@/views/portal/maintenance-management/order-center/maintenance-plan/index.vue'),
              meta: {
                title: '检修计划',
                icon: 'form',
                pageId: 'maintenance-plan',
                requiresAuth: true
              }
            }
          ]
        }
        ]
      },
      {
        path: 'device-management',
        component: ParentView,
        name: 'DeviceManagement',
        redirect: '/portal/device-management/device-center/device-ledger',
        alwaysShow: true,
        meta: {
          title: '设备管理',
          icon: 'monitor',
          requiresAuth: true,
          menuLevel: 'top'
        },
        children: [
        {
          path: 'device-center',
          component: ParentView,
          name: 'DeviceManagementDeviceCenter',
          redirect: '/portal/device-management/device-center/device-ledger',
          alwaysShow: true,
          meta: {
            title: '设备台账',
            icon: 'box',
            requiresAuth: true
          },
          children: [
            {
              path: 'device-ledger',
              name: 'DeviceManagementDeviceCenterDeviceLedger',
              component: () => import('@/views/portal/device-management/device-center/device-ledger/index.vue'),
              meta: {
                title: '设备总览',
                icon: 'form',
                pageId: 'device-ledger',
                requiresAuth: true
              }
            },
            {
              path: 'spare-overview',
              name: 'DeviceManagementDeviceCenterSpareOverview',
              component: () => import('@/views/portal/device-management/device-center/spare-overview/index.vue'),
              meta: {
                title: '备件仓库',
                icon: 'form',
                pageId: 'spare-overview',
                requiresAuth: true
              }
            }
          ]
        }
        ]
      },
      {
        path: 'resource-management',
        component: ParentView,
        name: 'ResourceManagement',
        redirect: '/portal/resource-management/resource-center/resource-files',
        alwaysShow: true,
        meta: {
          title: '资源管理',
          icon: 'folder',
          requiresAuth: true,
          menuLevel: 'top'
        },
        children: [
        {
          path: 'resource-center',
          component: ParentView,
          name: 'ResourceManagementResourceCenter',
          redirect: '/portal/resource-management/resource-center/resource-files',
          alwaysShow: true,
          meta: {
            title: '资源中心',
            icon: 'folder-opened',
            requiresAuth: true
          },
          children: [
            {
              path: 'resource-files',
              name: 'ResourceManagementResourceCenterResourceFiles',
              component: () => import('@/views/portal/resource-management/resource-center/resource-files/index.vue'),
              meta: {
                title: '资料档案',
                icon: 'form',
                pageId: 'resource-files',
                requiresAuth: true
              }
            },
            {
              path: 'personnel-schedule',
              name: 'ResourceManagementResourceCenterPersonnelSchedule',
              component: () => import('@/views/portal/resource-management/resource-center/personnel-schedule/index.vue'),
              meta: {
                title: '班组排班',
                icon: 'form',
                pageId: 'personnel-schedule',
                requiresAuth: true
              }
            }
          ]
        }
        ]
      },
      {
        path: 'system-management',
        component: ParentView,
        name: 'SystemManagement',
        redirect: '/portal/system-management/system-center/user-center',
        alwaysShow: true,
        meta: {
          title: '系统管理',
          icon: 'setting',
          requiresAuth: true,
          menuLevel: 'top'
        },
        children: [
        {
          path: 'system-center',
          component: ParentView,
          name: 'SystemManagementSystemCenter',
          redirect: '/portal/system-management/system-center/user-center',
          alwaysShow: true,
          meta: {
            title: '权限中心',
            icon: 'lock',
            requiresAuth: true
          },
          children: [
            {
              path: 'user-center',
              name: 'SystemManagementSystemCenterUserCenter',
              component: () => import('@/views/portal/system-management/system-center/user-center/index.vue'),
              meta: {
                title: '用户管理',
                icon: 'form',
                pageId: 'user-center',
                requiresAuth: true
              }
            },
            {
              path: 'role-strategy',
              name: 'SystemManagementSystemCenterRoleStrategy',
              component: () => import('@/views/portal/system-management/system-center/role-strategy/index.vue'),
              meta: {
                title: '角色策略',
                icon: 'form',
                pageId: 'role-strategy',
                requiresAuth: true
              }
            }
          ]
        }
        ]
      }
];
function collectLeafPaths(routes, basePath) {
  const leafPaths = [];
  routes.forEach((route) => {
    const currentPath = route.path.startsWith('/')
      ? route.path
      : [basePath, route.path].join('/').replace(/\/{2,}/g, '/');
    if (route.children && route.children.length) {
      leafPaths.push(...collectLeafPaths(route.children, currentPath));
      return;
    }
    leafPaths.push(currentPath);
  });
  return leafPaths;
}
const portalLeafPaths = collectLeafPaths(portalRoutes, '/portal');
const fallbackPortalPath = '/portal/smart-inspection/uav-inspection/inspection-plan';
function resolveDefaultPortalPath() {
  const preference = getNavPreference();
  if (preference && preference.path && portalLeafPaths.includes(preference.path)) {
    return preference.path;
  }
  return fallbackPortalPath;
}
export const constantRoutes = [
  {
    path: '/',
    redirect: () => (hasSession() ? resolveDefaultPortalPath() : '/login'),
    hidden: true
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login.vue'),
    hidden: true
  },
  {
    path: '/portal',
    component: Layout,
    redirect: () => resolveDefaultPortalPath(),
    meta: {
      title: '门户首页',
      icon: 'home',
      requiresAuth: true
    },
    children: portalRoutes
  },
  {
    path: '*',
    redirect: () => (hasSession() ? resolveDefaultPortalPath() : '/login'),
    hidden: true
  }
];
const router = new VueRouter({
  mode: 'hash',
  routes: constantRoutes
});
router.beforeEach((to, from, next) => {
  const loggedIn = hasSession();
  const requiresAuth = to.matched.some((record) => record.meta && record.meta.requiresAuth);
  if (requiresAuth && !loggedIn) {
    next('/login');
    return;
  }
  if (to.path === '/login' && loggedIn) {
    next(resolveDefaultPortalPath());
    return;
  }
  next();
});
export default router;


