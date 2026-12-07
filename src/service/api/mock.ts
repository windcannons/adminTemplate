import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';

/** 模拟响应码，与真实请求保持同一套环境变量配置 */
const MOCK_SUCCESS_CODE = import.meta.env.VITE_SERVICE_SUCCESS_CODE || '0000';

/**
 * 创建本地模拟数据适配器
 *
 * 仅用于模板演示：不发送真实请求，直接返回固定数据。
 * 接入真实后端时，删除对应接口的 adapter 配置即可。
 */
export function createMockAdapter<T>(getData: () => T) {
  return async (config: InternalAxiosRequestConfig): Promise<AxiosResponse<App.Service.Response<T>>> => ({
    config,
    data: {
      code: MOCK_SUCCESS_CODE,
      msg: 'mock success',
      data: getData()
    },
    headers: {},
    status: 200,
    statusText: 'OK'
  });
}

/** 本地分页 */
function paginate<T>(
  records: T[],
  current?: number | null,
  size?: number | null
): Api.Common.PaginatingQueryRecord<T> {
  const page = current ?? 1;
  const pageSize = size ?? 10;
  const start = (page - 1) * pageSize;

  return {
    current: page,
    size: pageSize,
    total: records.length,
    records: records.slice(start, start + pageSize)
  };
}

const commonRecord = {
  createBy: 'Admin',
  createTime: '2026-01-05 09:20:00',
  updateBy: 'Admin',
  updateTime: '2026-03-18 14:36:00'
};

/** 用户模拟数据 */
const mockUsers: Api.SystemManage.User[] = [
  {
    ...commonRecord,
    id: 1,
    status: '1',
    userName: 'Super',
    userGender: '1',
    nickName: '超级管理员',
    userPhone: '13800000001',
    userEmail: 'super@example.com',
    userRoles: ['R_SUPER']
  },
  {
    ...commonRecord,
    id: 2,
    status: '1',
    userName: 'Admin',
    userGender: '2',
    nickName: '管理员',
    userPhone: '13800000002',
    userEmail: 'admin@example.com',
    userRoles: ['R_ADMIN']
  },
  {
    ...commonRecord,
    id: 3,
    status: '1',
    userName: 'User',
    userGender: '1',
    nickName: '普通用户',
    userPhone: '13800000003',
    userEmail: 'user@example.com',
    userRoles: ['R_USER']
  },
  {
    ...commonRecord,
    id: 4,
    status: '2',
    userName: 'zhangsan',
    userGender: '1',
    nickName: '张三',
    userPhone: '13800000004',
    userEmail: 'zhangsan@example.com',
    userRoles: ['R_USER']
  },
  {
    ...commonRecord,
    id: 5,
    status: '1',
    userName: 'lisi',
    userGender: '2',
    nickName: '李四',
    userPhone: '13800000005',
    userEmail: 'lisi@example.com',
    userRoles: ['R_ADMIN', 'R_USER']
  },
  {
    ...commonRecord,
    id: 6,
    status: '1',
    userName: 'wangwu',
    userGender: '1',
    nickName: '王五',
    userPhone: '13800000006',
    userEmail: 'wangwu@example.com',
    userRoles: ['R_USER']
  },
  {
    ...commonRecord,
    id: 7,
    status: '2',
    userName: 'zhaoliu',
    userGender: '2',
    nickName: '赵六',
    userPhone: '13800000007',
    userEmail: 'zhaoliu@example.com',
    userRoles: ['R_USER']
  },
  {
    ...commonRecord,
    id: 8,
    status: '1',
    userName: 'sunqi',
    userGender: '1',
    nickName: '孙七',
    userPhone: '13800000008',
    userEmail: 'sunqi@example.com',
    userRoles: ['R_USER']
  },
  {
    ...commonRecord,
    id: 9,
    status: '1',
    userName: 'zhouba',
    userGender: '2',
    nickName: '周八',
    userPhone: '13800000009',
    userEmail: 'zhouba@example.com',
    userRoles: ['R_ADMIN']
  },
  {
    ...commonRecord,
    id: 10,
    status: '2',
    userName: 'wujiu',
    userGender: '1',
    nickName: '吴九',
    userPhone: '13800000010',
    userEmail: 'wujiu@example.com',
    userRoles: ['R_USER']
  },
  {
    ...commonRecord,
    id: 11,
    status: '1',
    userName: 'zhengshi',
    userGender: '2',
    nickName: '郑十',
    userPhone: '13800000011',
    userEmail: 'zhengshi@example.com',
    userRoles: ['R_USER']
  },
  {
    ...commonRecord,
    id: 12,
    status: '1',
    userName: 'guest',
    userGender: null,
    nickName: '访客',
    userPhone: '13800000012',
    userEmail: 'guest@example.com',
    userRoles: []
  }
];

/** 角色模拟数据 */
const mockRoles: Api.SystemManage.Role[] = [
  {
    ...commonRecord,
    id: 1,
    status: '1',
    roleName: '超级管理员',
    roleCode: 'R_SUPER',
    roleDesc: '拥有系统全部权限'
  },
  {
    ...commonRecord,
    id: 2,
    status: '1',
    roleName: '管理员',
    roleCode: 'R_ADMIN',
    roleDesc: '负责日常数据维护'
  },
  {
    ...commonRecord,
    id: 3,
    status: '1',
    roleName: '普通用户',
    roleCode: 'R_USER',
    roleDesc: '仅可查看业务数据'
  },
  {
    ...commonRecord,
    id: 4,
    status: '2',
    roleName: '测试角色',
    roleCode: 'R_TEST',
    roleDesc: '用于联调测试'
  },
  {
    ...commonRecord,
    id: 5,
    status: '2',
    roleName: '访客',
    roleCode: 'R_GUEST',
    roleDesc: '只读访客角色'
  }
];

/** 菜单模拟数据 */
const mockMenus: Api.SystemManage.Menu[] = [
  {
    ...commonRecord,
    id: 1,
    parentId: 0,
    menuType: '2',
    menuName: '首页',
    routeName: 'home',
    routePath: '/home',
    component: 'layout.base$view.home',
    icon: 'mdi:monitor-dashboard',
    iconType: '1',
    i18nKey: 'route.home',
    order: 1,
    status: '1',
    hideInMenu: false
  },
  {
    ...commonRecord,
    id: 2,
    parentId: 0,
    menuType: '1',
    menuName: '功能示例',
    routeName: 'function',
    routePath: '/function',
    component: 'layout.base',
    icon: 'icon-park-outline:all-application',
    iconType: '1',
    i18nKey: 'route.function',
    order: 6,
    status: '1',
    hideInMenu: false
  },
  {
    ...commonRecord,
    id: 3,
    parentId: 2,
    menuType: '2',
    menuName: '请求示例',
    routeName: 'function_request',
    routePath: '/function/request',
    component: 'view.function_request',
    icon: 'carbon:network-overlay',
    iconType: '1',
    i18nKey: 'route.function_request',
    order: 3,
    status: '1',
    hideInMenu: false
  },
  {
    ...commonRecord,
    id: 4,
    parentId: 0,
    menuType: '1',
    menuName: '系统管理',
    routeName: 'manage',
    routePath: '/manage',
    component: 'layout.base',
    icon: 'carbon:cloud-service-management',
    iconType: '1',
    i18nKey: 'route.manage',
    order: 9,
    status: '1',
    hideInMenu: false
  },
  {
    ...commonRecord,
    id: 5,
    parentId: 4,
    menuType: '2',
    menuName: '用户管理',
    routeName: 'manage_user',
    routePath: '/manage/user',
    component: 'view.manage_user',
    icon: 'ic:round-manage-accounts',
    iconType: '1',
    i18nKey: 'route.manage_user',
    order: 1,
    status: '1',
    hideInMenu: false
  },
  {
    ...commonRecord,
    id: 6,
    parentId: 4,
    menuType: '2',
    menuName: '角色管理',
    routeName: 'manage_role',
    routePath: '/manage/role',
    component: 'view.manage_role',
    icon: 'carbon:user-role',
    iconType: '1',
    i18nKey: 'route.manage_role',
    order: 2,
    status: '1',
    hideInMenu: false
  },
  {
    ...commonRecord,
    id: 7,
    parentId: 4,
    menuType: '2',
    menuName: '菜单管理',
    routeName: 'manage_menu',
    routePath: '/manage/menu',
    component: 'view.manage_menu',
    icon: 'material-symbols:route',
    iconType: '1',
    i18nKey: 'route.manage_menu',
    order: 3,
    status: '2',
    hideInMenu: false
  }
];

/** 查询用户列表（支持搜索与分页） */
export function getMockUserList(params?: Api.SystemManage.UserSearchParams): Api.SystemManage.UserList {
  const { userName, userGender, nickName, userPhone, userEmail, status } = params || {};

  const records = mockUsers.filter(item => {
    if (userName && !item.userName.includes(userName)) return false;
    if (nickName && !item.nickName.includes(nickName)) return false;
    if (userPhone && !item.userPhone.includes(userPhone)) return false;
    if (userEmail && !item.userEmail.includes(userEmail)) return false;
    if (userGender && item.userGender !== userGender) return false;
    if (status && item.status !== status) return false;

    return true;
  });

  return paginate(records, params?.current, params?.size);
}

/** 查询角色列表（支持搜索与分页） */
export function getMockRoleList(params?: Api.SystemManage.RoleSearchParams): Api.SystemManage.RoleList {
  const { roleName, roleCode, status } = params || {};

  const records = mockRoles.filter(item => {
    if (roleName && !item.roleName.includes(roleName)) return false;
    if (roleCode && !item.roleCode.includes(roleCode)) return false;
    if (status && item.status !== status) return false;

    return true;
  });

  return paginate(records, params?.current, params?.size);
}

/** 查询全部启用角色 */
export function getMockAllRoles(): Api.SystemManage.AllRole[] {
  return mockRoles
    .filter(item => item.status === '1')
    .map(item => ({
      id: item.id,
      roleName: item.roleName,
      roleCode: item.roleCode
    }));
}

/** 查询菜单列表（分页） */
export function getMockMenuList(): Api.SystemManage.MenuList {
  return paginate(mockMenus);
}

/** 查询全部页面 */
export function getMockAllPages(): string[] {
  return ['home', 'function', 'function_request', 'manage', 'manage_user', 'manage_role', 'manage_menu'];
}

/** 查询菜单树 */
export function getMockMenuTree(): Api.SystemManage.MenuTree[] {
  return [
    {
      id: 1,
      label: '首页',
      pId: 0
    },
    {
      id: 2,
      label: '功能示例',
      pId: 0,
      children: [
        {
          id: 3,
          label: '请求示例',
          pId: 2
        }
      ]
    },
    {
      id: 4,
      label: '系统管理',
      pId: 0,
      children: [
        {
          id: 5,
          label: '用户管理',
          pId: 4
        },
        {
          id: 6,
          label: '角色管理',
          pId: 4
        },
        {
          id: 7,
          label: '菜单管理',
          pId: 4
        }
      ]
    }
  ];
}

/** 当前时间，格式 YYYY-MM-DD HH:mm:ss */
function currentTime() {
  const date = new Date();
  const pad = (value: number) => String(value).padStart(2, '0');

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(
    date.getMinutes()
  )}:${pad(date.getSeconds())}`;
}

/** 生成下一个自增 id */
function nextId(list: { id: number }[]) {
  return list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

/** 按 id 删除记录 */
function removeByIds<T extends { id: number }>(list: T[], ids: number[]) {
  const idSet = new Set(ids);

  for (let i = list.length - 1; i >= 0; i -= 1) {
    if (idSet.has(list[i].id)) {
      list.splice(i, 1);
    }
  }
}

/** 新增用户 */
export function createMockUser(payload: Partial<Api.SystemManage.User>): Api.SystemManage.User {
  const time = currentTime();

  const user: Api.SystemManage.User = {
    createBy: 'Admin',
    createTime: time,
    updateBy: 'Admin',
    updateTime: time,
    status: '1',
    userName: '',
    userGender: null,
    nickName: '',
    userPhone: '',
    userEmail: '',
    userRoles: [],
    ...payload,
    id: nextId(mockUsers)
  };

  mockUsers.unshift(user);

  return user;
}

/** 更新用户 */
export function updateMockUser(id: number, payload: Partial<Api.SystemManage.User>) {
  const target = mockUsers.find(item => item.id === id);

  if (!target) return null;

  Object.assign(target, payload, { id, updateBy: 'Admin', updateTime: currentTime() });

  return target;
}

/** 删除用户（单个或批量） */
export function deleteMockUsers(ids: number[]) {
  removeByIds(mockUsers, ids);
}

/** 新增角色 */
export function createMockRole(payload: Partial<Api.SystemManage.Role>): Api.SystemManage.Role {
  const time = currentTime();

  const role: Api.SystemManage.Role = {
    createBy: 'Admin',
    createTime: time,
    updateBy: 'Admin',
    updateTime: time,
    status: '1',
    roleName: '',
    roleCode: '',
    roleDesc: '',
    ...payload,
    id: nextId(mockRoles)
  };

  mockRoles.unshift(role);

  return role;
}

/** 更新角色 */
export function updateMockRole(id: number, payload: Partial<Api.SystemManage.Role>) {
  const target = mockRoles.find(item => item.id === id);

  if (!target) return null;

  Object.assign(target, payload, { id, updateBy: 'Admin', updateTime: currentTime() });

  return target;
}

/** 删除角色（单个或批量） */
export function deleteMockRoles(ids: number[]) {
  removeByIds(mockRoles, ids);
}

/** 新增菜单 */
export function createMockMenu(payload: Partial<Api.SystemManage.Menu>): Api.SystemManage.Menu {
  const time = currentTime();

  const menu: Api.SystemManage.Menu = {
    createBy: 'Admin',
    createTime: time,
    updateBy: 'Admin',
    updateTime: time,
    parentId: 0,
    menuType: '2',
    menuName: '',
    routeName: '',
    routePath: '',
    component: '',
    icon: 'mdi:menu',
    iconType: '1',
    i18nKey: null,
    order: 1,
    status: '1',
    hideInMenu: false,
    ...payload,
    id: nextId(mockMenus)
  };

  mockMenus.push(menu);

  return menu;
}

/** 更新菜单 */
export function updateMockMenu(id: number, payload: Partial<Api.SystemManage.Menu>) {
  const target = mockMenus.find(item => item.id === id);

  if (!target) return null;

  Object.assign(target, payload, { id, updateBy: 'Admin', updateTime: currentTime() });

  return target;
}

/** 删除菜单（单个或批量，子菜单一并删除） */
export function deleteMockMenus(ids: number[]) {
  const idSet = new Set(ids);

  for (let i = mockMenus.length - 1; i >= 0; i -= 1) {
    if (idSet.has(mockMenus[i].id) || idSet.has(mockMenus[i].parentId)) {
      idSet.add(mockMenus[i].id);
      mockMenus.splice(i, 1);
    }
  }
}

export interface MockRoleMenuAuth {
  /** 已授权的菜单 id */
  menuIds: number[];
  /** 角色首页 */
  home: string;
}

/** 角色菜单授权 */
const roleMenuAuthMap = new Map<number, MockRoleMenuAuth>([
  [1, { menuIds: [1, 2, 3, 4, 5, 6, 7], home: 'home' }],
  [2, { menuIds: [1, 4, 5], home: 'home' }],
  [3, { menuIds: [1], home: 'home' }]
]);

/** 查询角色菜单授权 */
export function getMockRoleMenuAuth(roleId: number): MockRoleMenuAuth {
  const auth = roleMenuAuthMap.get(roleId);

  return auth ? { menuIds: [...auth.menuIds], home: auth.home } : { menuIds: [], home: 'home' };
}

/** 保存角色菜单授权 */
export function saveMockRoleMenuAuth(roleId: number, auth: MockRoleMenuAuth) {
  roleMenuAuthMap.set(roleId, { menuIds: [...auth.menuIds], home: auth.home });
}

/** 角色按钮授权 */
const roleButtonAuthMap = new Map<number, number[]>([
  [1, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
  [2, [1, 2, 3]],
  [3, [1]]
]);

/** 查询角色按钮授权 */
export function getMockRoleButtonIds(roleId: number) {
  return [...(roleButtonAuthMap.get(roleId) ?? [])];
}

/** 保存角色按钮授权 */
export function saveMockRoleButtonIds(roleId: number, ids: number[]) {
  roleButtonAuthMap.set(roleId, [...ids]);
}
