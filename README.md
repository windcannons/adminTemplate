# Admin Template

一个基于 Vue3、Vite、TypeScript、NaiveUI、Pinia 与 UnoCSS 的后台管理模板。项目已完成初始化，登录与列表数据均可在无后端的情况下直接预览，适合作为新项目的起点。

## 技术栈

| 能力 | 方案 |
| --- | --- |
| 框架 | Vue 3 + TypeScript + Vite |
| UI | NaiveUI |
| 状态 | Pinia |
| 路由 | Vue Router + `@elegant-router/vue`（按目录自动生成） |
| 样式 | UnoCSS + SCSS |
| 请求 | `@sa/axios` 封装（`src/service`） |
| 测试 | Vitest |

## 环境要求

- Node.js >= 20.19.0
- pnpm >= 10.5.0

## 快速开始

```bash
# 首次运行前复制环境变量
cp .env.example .env

# 安装依赖
pnpm i

# 启动开发环境（test 模式）
pnpm dev

# 启动开发环境（prod 模式）
pnpm dev:prod

# 代码检查 / 类型检查 / 单元测试
pnpm lint
pnpm typecheck
pnpm test

# 构建
pnpm build
```

### 演示模式说明

- **登录**：登录页点击「确认」直接进入首页，不校验账号密码，也不请求登录接口。
- **列表数据**：用户、角色、菜单页面使用 `src/service/api/mock.ts` 中的本地数据，支持搜索、分页以及新增、编辑、删除、批量删除和角色授权；数据保存在内存中，刷新页面后恢复初始值。
- **恢复真实登录**：将 `src/views/_builtin/login/modules/pwd-login.vue` 中的 `loginWithoutVerify` 改回 `authStore.login`。
- **恢复真实接口**：删除 `src/service/api/system-manage.ts` 中各接口的 `adapter` 配置即可。

## 目录结构

```text
├── build                # 构建配置与插件
├── packages             # 工作区内的基础能力包（axios、hooks、utils 等）
├── public               # 静态资源
├── src
│   ├── assets           # 图片与本地图标
│   ├── components       # 通用组件
│   ├── constants        # 常量与选项
│   ├── enum             # 枚举
│   ├── hooks            # 组合式函数（common / business）
│   ├── layouts          # 布局
│   ├── locales          # 国际化
│   ├── plugins          # 插件初始化
│   ├── router           # 路由与守卫
│   ├── service          # 请求封装与接口
│   ├── store            # Pinia 状态
│   ├── styles           # 样式
│   ├── theme            # 主题配置
│   ├── typings          # 类型声明
│   ├── utils            # 工具函数
│   └── views            # 页面
├── tests                # 单元测试
├── index.html
├── package.json
├── tsconfig.json
├── uno.config.ts
└── vite.config.ts
```

## 页面开发规范

### 1. 目录与路由约定

路由由 `@elegant-router/vue` 根据 `src/views` 目录自动生成，**页面放在哪个目录，就对应哪个路由**。

| 文件位置 | 路由 name | 路由 path |
| --- | --- | --- |
| `src/views/home/index.vue` | `home` | `/home` |
| `src/views/manage/user/index.vue` | `manage_user` | `/manage/user` |
| `src/views/manage/role/index.vue` | `manage_role` | `/manage/role` |
| `src/views/manage/menu/index.vue` | `manage_menu` | `/manage/menu` |

约定：

- 一级目录视为菜单分组，`index.vue` 为分组下的页面；两级以上继续用目录嵌套表达。
- 以 `_` 开头的目录用于内置页面，生成路由时会去掉该前缀（如 `_builtin/login` → `login`），通常只放登录、异常页等基础页面。
- 需要完全自定义的静态路由可写在 `src/router/routes/index.ts` 的 `customRoutes` 中。
- 新增页面后执行 `pnpm gen-route`（开发模式下也会自动生成），生成结果位于 `src/router/elegant/`。
- 生成后可在 `src/router/elegant/routes.ts` 中补充菜单与权限信息：

```ts
{
  name: 'manage_user',
  path: '/manage/user',
  component: 'view.manage_user',
  meta: {
    title: 'manage_user',
    i18nKey: 'route.manage_user',
    icon: 'ic:round-manage-accounts',
    order: 1,
    roles: ['R_ADMIN'], // 仅静态路由模式生效
    keepAlive: true // 是否缓存页面
  }
}
```

- 页面标题、菜单名称统一走 i18n：在 `src/locales/langs/zh-cn.json` 与 `en-us.json` 的 `route` 下补充 `route.<路由name>`。
- 菜单顺序由 `meta.order` 控制；`hideInMenu` 可隐藏菜单但保留路由；`constant: true` 表示无需登录即可访问。

### 2. 页面文件组织

一个业务页面按以下结构拆分，避免单文件过大：

```text
src/views/manage/user/
├── index.vue                    # 页面入口：表格、分页、操作入口
└── modules/
    ├── user-search.vue          # 查询条件表单
    ├── user-operate-drawer.vue  # 新增 / 编辑抽屉
    └── shared.ts                # 页面内共享的常量、转换函数（可选）
```

- 页面组件使用 `<script setup lang="tsx">`：表格列的 `render` 需要 JSX。
- 查询组件通过 `v-model:model` 接收查询参数，`search` 事件触发查询。
- 新增/编辑抽屉通过 `v-model:visible` 控制显隐，`submitted` 事件通知列表刷新。
- 组件命名使用 PascalCase，文件名使用 kebab-case。

### 3. 增删改查列表页开发步骤

以「文章管理」为例，从零完成一个标准 CRUD 列表页。

#### 第一步：定义类型

在 `src/typings/api/article.d.ts` 中声明（类型为全局 `Api` 命名空间，无需 import）：

```ts
declare namespace Api {
  namespace Article {
    /** 文章 */
    type Item = Common.CommonRecord<{
      title: string;
      author: string;
    }>;

    /** 查询参数 */
    type SearchParams = CommonType.RecordNullable<
      Pick<Item, 'title' | 'author' | 'status'> & Pick<Common.PaginatingCommonParams, 'current' | 'size'>
    >;

    /** 分页结果 */
    type List = Common.PaginatingQueryRecord<Item>;
  }
}
```

后端分页返回结构约定为 `{ records, current, size, total }`，与 `defaultTransform` 对应。

#### 第二步：定义接口

在 `src/service/api/article.ts` 中定义请求，并在 `src/service/api/index.ts` 中导出：

```ts
import { request } from '../request';

/** 查询文章列表 */
export function fetchGetArticleList(params?: Api.Article.SearchParams) {
  return request<Api.Article.List>({
    url: '/article/list',
    method: 'get',
    params
  });
}

/** 新增文章 */
export function fetchCreateArticle(data: Api.Article.Item) {
  return request({ url: '/article', method: 'post', data });
}

/** 更新文章 */
export function fetchUpdateArticle(id: number, data: Api.Article.Item) {
  return request({ url: `/article/${id}`, method: 'put', data });
}

/** 删除文章 */
export function fetchDeleteArticle(id: number) {
  return request({ url: `/article/${id}`, method: 'delete' });
}
```

需要在没有后端时预览，可参考 `system-manage.ts`，给接口追加 `adapter: createMockAdapter(() => 本地数据)`。

#### 第三步：编写查询组件

`src/views/manage/article/modules/article-search.vue`：

```vue
<script setup lang="ts">
import { toRaw } from 'vue';
import { jsonClone } from '@sa/utils';
import { enableStatusOptions } from '@/constants/business';
import { translateOptions } from '@/utils/common';
import { $t } from '@/locales';

defineOptions({ name: 'ArticleSearch' });

interface Emits {
  (e: 'search'): void;
}

const emit = defineEmits<Emits>();

const model = defineModel<Api.Article.SearchParams>('model', { required: true });

const defaultModel = jsonClone(toRaw(model.value));

function resetModel() {
  Object.assign(model.value, defaultModel);
}

function reset() {
  resetModel();
  emit('search');
}
</script>

<template>
  <NCard :bordered="false" size="small" class="card-wrapper">
    <NCollapse :default-expanded-names="['article-search']">
      <NCollapseItem :title="$t('common.search')" name="article-search">
        <NForm :model="model" label-placement="left" :label-width="80">
          <NGrid responsive="screen" item-responsive>
            <NFormItemGi span="24 s:12 m:6" :label="$t('page.article.title')" path="title" class="pr-24px">
              <NInput v-model:value="model.title" :placeholder="$t('page.article.form.title')" />
            </NFormItemGi>
            <NFormItemGi span="24 s:12 m:6" :label="$t('page.article.author')" path="author" class="pr-24px">
              <NInput v-model:value="model.author" :placeholder="$t('page.article.form.author')" />
            </NFormItemGi>
            <NFormItemGi span="24 s:12 m:6" :label="$t('page.article.status')" path="status" class="pr-24px">
              <NSelect
                v-model:value="model.status"
                :options="translateOptions(enableStatusOptions)"
                :placeholder="$t('page.article.form.status')"
                clearable
              />
            </NFormItemGi>
            <NFormItemGi span="24 m:12" class="pr-24px">
              <NSpace class="w-full" justify="end">
                <NButton @click="reset">{{ $t('common.reset') }}</NButton>
                <NButton type="primary" ghost @click="emit('search')">{{ $t('common.search') }}</NButton>
              </NSpace>
            </NFormItemGi>
          </NGrid>
        </NForm>
      </NCollapseItem>
    </NCollapse>
  </NCard>
</template>
```

#### 第四步：编写列表页

`src/views/manage/article/index.vue`：

```vue
<script setup lang="tsx">
import { ref } from 'vue';
import { NButton, NPopconfirm, NTag } from 'naive-ui';
import { fetchGetArticleList } from '@/service/api';
import { $t } from '@/locales';
import { defaultTransform, useNaivePaginatedTable, useTableOperate } from '@/hooks/common/table';
import ArticleSearch from './modules/article-search.vue';
import ArticleOperateDrawer from './modules/article-operate-drawer.vue';

/** 查询参数，与接口约定保持一致 */
const searchParams = ref<Api.Article.SearchParams>({
  current: 1,
  size: 10,
  title: null,
  author: null,
  status: null
});

/** 表格：查询、分页、列设置、列渲染 */
const { columns, columnChecks, data, loading, getData, getDataByPage, mobilePagination } = useNaivePaginatedTable({
  api: () => fetchGetArticleList(searchParams.value),
  transform: response => defaultTransform(response),
  onPaginationParamsChange: params => {
    searchParams.value.current = params.page;
    searchParams.value.size = params.pageSize;
  },
  columns: () => [
    { type: 'selection', align: 'center', width: 48 },
    {
      key: 'index',
      title: $t('common.index'),
      align: 'center',
      width: 64,
      render: (_, index) => index + 1
    },
    { key: 'title', title: $t('page.article.title'), minWidth: 160 },
    { key: 'author', title: $t('page.article.author'), align: 'center', width: 120 },
    {
      key: 'status',
      title: $t('page.article.status'),
      align: 'center',
      width: 100,
      render: row => {
        if (row.status === null) return null;

        const label = row.status === '1' ? $t('page.manage.common.status.enable') : $t('page.manage.common.status.disable');

        return <NTag type={row.status === '1' ? 'success' : 'warning'}>{label}</NTag>;
      }
    },
    {
      key: 'operate',
      title: $t('common.operate'),
      align: 'center',
      width: 130,
      render: row => (
        <div class="flex-center gap-8px">
          <NButton type="primary" ghost size="small" onClick={() => edit(row.id)}>
            {$t('common.edit')}
          </NButton>
          <NPopconfirm onPositiveClick={() => handleDelete(row.id)}>
            {{
              default: () => $t('common.confirmDelete'),
              trigger: () => (
                <NButton type="error" ghost size="small">
                  {$t('common.delete')}
                </NButton>
              )
            }}
          </NPopconfirm>
        </div>
      )
    }
  ]
});

/** 新增 / 编辑 / 删除所需的状态与回调 */
const { drawerVisible, operateType, editingData, handleAdd, handleEdit, checkedRowKeys, onBatchDeleted, onDeleted } =
  useTableOperate(data, 'id', getData);

async function handleBatchDelete() {
  // TODO: 调用批量删除接口
  onBatchDeleted();
}

async function handleDelete(id: number) {
  // TODO: 调用删除接口
  onDeleted();
}

function edit(id: number) {
  handleEdit(id);
}
</script>

<template>
  <div class="min-h-500px flex-col-stretch gap-16px overflow-hidden lt-sm:overflow-auto">
    <ArticleSearch v-model:model="searchParams" @search="getDataByPage" />
    <NCard :title="$t('page.article.title')" :bordered="false" size="small" class="card-wrapper sm:flex-1-hidden">
      <template #header-extra>
        <TableHeaderOperation
          v-model:columns="columnChecks"
          :disabled-delete="checkedRowKeys.length === 0"
          :loading="loading"
          @add="handleAdd"
          @delete="handleBatchDelete"
          @refresh="getData"
        />
      </template>
      <NDataTable
        v-model:checked-row-keys="checkedRowKeys"
        :columns="columns"
        :data="data"
        size="small"
        remote
        :loading="loading"
        :pagination="mobilePagination"
        :row-key="row => row.id"
        class="sm:h-full"
      />
      <ArticleOperateDrawer
        v-model:visible="drawerVisible"
        :operate-type="operateType"
        :row-data="editingData"
        @submitted="getDataByPage"
      />
    </NCard>
  </div>
</template>
```

要点：

- `useNaivePaginatedTable` 负责请求、分页、加载态、列显隐（`columnChecks`）。
- `transform: response => defaultTransform(response)` 把 `{ records, current, size, total }` 转换为表格数据。
- `remote` 表示由后端分页，配合 `onPaginationParamsChange` 同步查询参数。
- `useTableOperate` 负责新增/编辑状态、选中行与删除后的刷新。
- `TableHeaderOperation` 是全局组件，提供新增、批量删除、刷新、列设置。

#### 第五步：编写新增 / 编辑抽屉

`src/views/manage/article/modules/article-operate-drawer.vue`：

```vue
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { jsonClone } from '@sa/utils';
import { enableStatusOptions } from '@/constants/business';
import { $t } from '@/locales';
import { useFormRules, useNaiveForm } from '@/hooks/common/form';

defineOptions({ name: 'ArticleOperateDrawer' });

interface Props {
  operateType: NaiveUI.TableOperateType;
  rowData?: Api.Article.Item | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{ (e: 'submitted'): void }>();

const visible = defineModel<boolean>('visible', { default: false });

const { formRef, validate, restoreValidation } = useNaiveForm();
const { defaultRequiredRule } = useFormRules();

const title = computed(() =>
  props.operateType === 'add' ? $t('page.article.addArticle') : $t('page.article.editArticle')
);

type Model = Pick<Api.Article.Item, 'title' | 'author' | 'status'>;

const model = ref<Model>(createDefaultModel());

function createDefaultModel(): Model {
  return { title: '', author: '', status: null };
}

const rules: Record<'title' | 'author' | 'status', App.Global.FormRule> = {
  title: defaultRequiredRule,
  author: defaultRequiredRule,
  status: defaultRequiredRule
};

function closeDrawer() {
  visible.value = false;
}

async function handleSubmit() {
  await validate();

  // TODO: 调用新增或编辑接口，成功后刷新列表
  window.$message?.success($t('common.updateSuccess'));
  closeDrawer();
  emit('submitted');
}

watch(visible, () => {
  if (visible.value) {
    model.value = props.operateType === 'edit' && props.rowData ? jsonClone(props.rowData) : createDefaultModel();
    restoreValidation();
  }
});
</script>

<template>
  <NDrawer v-model:show="visible" display-directive="show" :width="360">
    <NDrawerContent :title="title" :native-scrollbar="false" closable>
      <NForm ref="formRef" :model="model" :rules="rules">
        <NFormItem :label="$t('page.article.title')" path="title">
          <NInput v-model:value="model.title" :placeholder="$t('page.article.form.title')" />
        </NFormItem>
        <NFormItem :label="$t('page.article.author')" path="author">
          <NInput v-model:value="model.author" :placeholder="$t('page.article.form.author')" />
        </NFormItem>
        <NFormItem :label="$t('page.article.status')" path="status">
          <NRadioGroup v-model:value="model.status">
            <NRadio v-for="item in enableStatusOptions" :key="item.value" :value="item.value" :label="$t(item.label)" />
          </NRadioGroup>
        </NFormItem>
      </NForm>
      <template #footer>
        <NSpace :size="16">
          <NButton @click="closeDrawer">{{ $t('common.cancel') }}</NButton>
          <NButton type="primary" @click="handleSubmit">{{ $t('common.confirm') }}</NButton>
        </NSpace>
      </template>
    </NDrawerContent>
  </NDrawer>
</template>
```

#### 第六步：补充多语言

在 `src/locales/langs/zh-cn.json` 中：

```json
{
  "route": {
    "manage_article": "文章管理"
  },
  "page": {
    "article": {
      "title": "文章",
      "author": "作者",
      "status": "状态",
      "addArticle": "新增文章",
      "editArticle": "编辑文章",
      "form": {
        "title": "请输入文章标题",
        "author": "请输入作者",
        "status": "请选择状态"
      }
    }
  }
}
```

`en-us.json` 同步补充对应英文。i18n key 由类型约束，缺失时 `typecheck` 会报错。

#### 第七步：生成路由并配置菜单

```bash
pnpm gen-route
```

确认 `src/router/elegant/routes.ts` 生成 `manage_article` 后，补充 `meta.icon`、`meta.order`、`meta.roles` 等菜单信息，刷新页面即可看到菜单。

### 4. 请求层规范

- 所有接口统一放在 `src/service/api`，通过 `request` 发起，不要在组件里直接使用 axios/fetch。
- 统一返回结构：业务成功码由 `VITE_SERVICE_SUCCESS_CODE` 决定，`transform` 自动取出 `data`。
- 登录失效、Token 过期、重复错误提示等逻辑在 `src/service/request` 中统一处理，业务代码只关心 `data` 和 `error`。
- 分页接口返回 `{ records, current, size, total }`，列表页通过 `defaultTransform` 转换。
- 删除、编辑等操作完成后调用 `getData()` 或 `getDataByPage()` 刷新列表。

### 5. 模拟数据与真实后端切换

- 模拟数据统一放在 `src/service/api/mock.ts`，通过 `createMockAdapter` 注入到接口的 `adapter`。
- 接口结构、分页、搜索过滤均按真实接口的形态实现，替换时无需改动页面代码。
- 接入真实后端时，删除对应接口的 `adapter` 字段即可；登录同理，恢复 `authStore.login`。

### 6. 样式与组件约定

- 优先使用 UnoCSS 原子类；布局常用 `flex-col-stretch`、`card-wrapper`、`flex-center`、`gap-16px`。
- 数字简写使用 UnoCSS 形式：`gap-16px`、`text-14px`、`p-12px`。
- 图标：Iconify 直接写 `i-mdi:home` 或 `<SvgIcon icon="mdi:home" />`；本地图标放在 `src/assets/svg-icon`。
- 通用组件命名以业务含义为准，放在 `src/components`，全局组件由 `unplugin-vue-components` 自动注册。

### 7. 权限控制

- 路由权限：在路由 `meta.roles` 中声明角色，访问时由路由守卫校验（静态路由模式）。
- 按钮权限：使用 `useAuth()`：

```ts
import { useAuth } from '@/hooks/business/auth';

const { hasAuth } = useAuth();

// 有权限时展示按钮
const canDelete = hasAuth('article:delete');
```

- 超级管理员通过 `VITE_STATIC_SUPER_ROLE` 配置，默认拥有全部权限。

### 8. 质量检查

提交前执行：

```bash
pnpm lint       # 代码规范
pnpm typecheck  # 类型检查
pnpm test       # 单元测试
pnpm build      # 构建验证
```

## 配置说明

- 环境变量统一在 `.env`、`.env.test`、`.env.prod` 中维护，示例见 `.env.example`。
- 请求成功码、登出码、Token 过期码等通过 `VITE_SERVICE_*` 配置。
- 主题、布局等运行时配置位于 `src/theme`，可通过页面右上角主题设置实时预览。
- 路由生成结果位于 `src/router/elegant`，该目录由插件生成，避免手动大改。

## 常见问题

**新增页面后菜单不显示？**

1. 确认页面位于 `src/views` 下且目录层级正确；
2. 执行 `pnpm gen-route`；
3. 检查 `route.<name>` 的多语言配置是否存在；
4. 检查 `meta.roles` 是否包含当前用户角色。

**接口没有返回数据？**

当前模板默认使用本地模拟数据。如需真实接口，请在 `src/service/api/system-manage.ts` 中移除 `adapter`，并配置 `.env` 中的 `VITE_SERVICE_BASE_URL` 与代理。

**类型检查提示 i18n key 不存在？**

i18n key 由 `App.I18n.I18nKey` 约束，需同时在 `zh-cn.json` 与 `en-us.json` 中补充。

## 说明

项目基于 MIT 协议开源，可在保留版权信息的前提下自由使用与修改。
