import { request } from '../request';
import {
  createMockAdapter,
  createMockMenu,
  createMockRole,
  createMockUser,
  deleteMockMenus,
  deleteMockRoles,
  deleteMockUsers,
  getMockAllPages,
  getMockAllRoles,
  getMockMenuList,
  getMockMenuTree,
  getMockRoleButtonIds,
  getMockRoleList,
  getMockRoleMenuAuth,
  getMockUserList,
  saveMockRoleButtonIds,
  saveMockRoleMenuAuth,
  updateMockMenu,
  updateMockRole,
  updateMockUser
} from './mock';
import type { MockRoleMenuAuth } from './mock';

/**
 * 说明：以下接口使用本地模拟数据（src/service/api/mock.ts），便于模板无需后端即可预览。
 * 接入真实后端时，删除各接口的 `adapter` 配置即可恢复为真实请求。
 */

/** get role list */
export function fetchGetRoleList(params?: Api.SystemManage.RoleSearchParams) {
  return request<Api.SystemManage.RoleList>({
    url: '/systemManage/getRoleList',
    method: 'get',
    params,
    adapter: createMockAdapter(() => getMockRoleList(params))
  });
}

/**
 * get all roles
 *
 * these roles are all enabled
 */
export function fetchGetAllRoles() {
  return request<Api.SystemManage.AllRole[]>({
    url: '/systemManage/getAllRoles',
    method: 'get',
    adapter: createMockAdapter(() => getMockAllRoles())
  });
}

/** get user list */
export function fetchGetUserList(params?: Api.SystemManage.UserSearchParams) {
  return request<Api.SystemManage.UserList>({
    url: '/systemManage/getUserList',
    method: 'get',
    params,
    adapter: createMockAdapter(() => getMockUserList(params))
  });
}

/** get menu list */
export function fetchGetMenuList() {
  return request<Api.SystemManage.MenuList>({
    url: '/systemManage/getMenuList/v2',
    method: 'get',
    adapter: createMockAdapter(() => getMockMenuList())
  });
}

/** get all pages */
export function fetchGetAllPages() {
  return request<string[]>({
    url: '/systemManage/getAllPages',
    method: 'get',
    adapter: createMockAdapter(() => getMockAllPages())
  });
}

/** get menu tree */
export function fetchGetMenuTree() {
  return request<Api.SystemManage.MenuTree[]>({
    url: '/systemManage/getMenuTree',
    method: 'get',
    adapter: createMockAdapter(() => getMockMenuTree())
  });
}

/** create user */
export function fetchCreateUser(data: Partial<Api.SystemManage.User>) {
  return request<Api.SystemManage.User>({
    url: '/systemManage/createUser',
    method: 'post',
    data,
    adapter: createMockAdapter(() => createMockUser(data))
  });
}

/** update user */
export function fetchUpdateUser(id: number, data: Partial<Api.SystemManage.User>) {
  return request<Api.SystemManage.User | null>({
    url: `/systemManage/users/${id}`,
    method: 'put',
    data,
    adapter: createMockAdapter(() => updateMockUser(id, data))
  });
}

/** delete users */
export function fetchDeleteUsers(ids: number[]) {
  return request<void>({
    url: '/systemManage/deleteUsers',
    method: 'delete',
    data: { ids },
    adapter: createMockAdapter(() => deleteMockUsers(ids))
  });
}

/** create role */
export function fetchCreateRole(data: Partial<Api.SystemManage.Role>) {
  return request<Api.SystemManage.Role>({
    url: '/systemManage/createRole',
    method: 'post',
    data,
    adapter: createMockAdapter(() => createMockRole(data))
  });
}

/** update role */
export function fetchUpdateRole(id: number, data: Partial<Api.SystemManage.Role>) {
  return request<Api.SystemManage.Role | null>({
    url: `/systemManage/roles/${id}`,
    method: 'put',
    data,
    adapter: createMockAdapter(() => updateMockRole(id, data))
  });
}

/** delete roles */
export function fetchDeleteRoles(ids: number[]) {
  return request<void>({
    url: '/systemManage/deleteRoles',
    method: 'delete',
    data: { ids },
    adapter: createMockAdapter(() => deleteMockRoles(ids))
  });
}

/** create menu */
export function fetchCreateMenu(data: Partial<Api.SystemManage.Menu>) {
  return request<Api.SystemManage.Menu>({
    url: '/systemManage/createMenu',
    method: 'post',
    data,
    adapter: createMockAdapter(() => createMockMenu(data))
  });
}

/** update menu */
export function fetchUpdateMenu(id: number, data: Partial<Api.SystemManage.Menu>) {
  return request<Api.SystemManage.Menu | null>({
    url: `/systemManage/menus/${id}`,
    method: 'put',
    data,
    adapter: createMockAdapter(() => updateMockMenu(id, data))
  });
}

/** delete menus */
export function fetchDeleteMenus(ids: number[]) {
  return request<void>({
    url: '/systemManage/deleteMenus',
    method: 'delete',
    data: { ids },
    adapter: createMockAdapter(() => deleteMockMenus(ids))
  });
}

/** get role menu auth */
export function fetchGetRoleMenuAuth(roleId: number) {
  return request<MockRoleMenuAuth>({
    url: `/systemManage/roles/${roleId}/menus`,
    method: 'get',
    adapter: createMockAdapter(() => getMockRoleMenuAuth(roleId))
  });
}

/** update role menu auth */
export function fetchUpdateRoleMenuAuth(roleId: number, data: MockRoleMenuAuth) {
  return request<void>({
    url: `/systemManage/roles/${roleId}/menus`,
    method: 'put',
    data,
    adapter: createMockAdapter(() => saveMockRoleMenuAuth(roleId, data))
  });
}

/** get role button auth */
export function fetchGetRoleButtonIds(roleId: number) {
  return request<number[]>({
    url: `/systemManage/roles/${roleId}/buttons`,
    method: 'get',
    adapter: createMockAdapter(() => getMockRoleButtonIds(roleId))
  });
}

/** update role button auth */
export function fetchUpdateRoleButtons(roleId: number, ids: number[]) {
  return request<void>({
    url: `/systemManage/roles/${roleId}/buttons`,
    method: 'put',
    data: { ids },
    adapter: createMockAdapter(() => saveMockRoleButtonIds(roleId, ids))
  });
}
