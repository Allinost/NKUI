<template>
  <div class="app-shell">
    <header class="app-topbar">
      <div class="app-topbar__inner">
        <button type="button" class="app-topbar__brand" @click="scrollToTop">
          <img class="app-brand-mark" :src="nkuiHero" alt="NKUI" />
          <span class="app-brand-text">NKUI <span>Vue3</span></span>
        </button>
        <button type="button" class="app-search-trigger" @click="commandOpen = true">
          <Icon name="search" size="sm" />
          <span class="app-search-trigger__text">搜索组件、功能或操作...</span>
          <kbd>⌘ K</kbd>
        </button>
        <div class="app-topbar__actions">
          <span class="app-version">v1.0.0-alpha</span>
          <button
            type="button"
            class="theme-toggle"
            aria-label="主题定制"
            title="主题定制"
            @click="themePanelOpen = true"
          >
            <Icon name="settings" size="md" />
          </button>
          <button type="button" class="theme-toggle" aria-label="切换主题" title="切换主题" @click="toggleTheme">
            <Icon :name="theme === 'dark' ? 'sun' : 'moon'" size="md" />
          </button>
        </div>
      </div>
    </header>

    <div class="app">
      <header class="app-hero">
        <span class="app-hero__glow" aria-hidden="true" />
        <div class="app-hero__content">
          <span class="app-hero__eyebrow"><span class="app-hero__dot" /> Vue 3 Component System</span>
          <h1>构建统一、精致的企业级界面</h1>
          <p>
            NKUI 提供 63 个开箱即用的 Vue3 组件，内置双主题与运行时主题定制、响应式布局、完整表单校验与无障碍交互，
            从基础控件到数据看板与高级布局模板一应俱全。
          </p>
          <div class="app-hero__actions">
            <Button size="lg" @click="commandOpen = true">打开命令面板</Button>
            <Button size="lg" variant="outline" @click="themePanelOpen = true">主题定制</Button>
          </div>
          <div class="app-hero__stats">
            <div class="app-hero__stat"><strong>63</strong><span>导出组件</span></div>
            <div class="app-hero__stat"><strong>2</strong><span>外观模式 + 任意主题色</span></div>
            <div class="app-hero__stat"><strong>6</strong><span>响应式断点</span></div>
            <div class="app-hero__stat"><strong>⌘K</strong><span>全局命令检索</span></div>
          </div>
        </div>
        <div class="app-hero__visual" aria-hidden="true">
          <img :src="nkuiHero" alt="" />
        </div>
      </header>

      <div class="app-layout">
        <aside class="app-nav" aria-label="组件目录">
          <div class="app-nav__head">
            <span class="app-nav__title">组件导航</span>
            <span class="app-nav__count">{{ sectionTotal }}</span>
          </div>
          <div class="app-nav__scroll">
            <div v-for="group in navGroups" :key="group.name" class="app-nav__group">
              <div class="app-nav__group-title">{{ group.name }}</div>
              <a
                v-for="item in group.items"
                :key="item.id"
                class="app-nav__link"
                :class="{ 'app-nav__link--active': activeSection === item.id }"
                :href="`#${item.id}`"
                @click.prevent="scrollToSection(item.id)"
              >{{ item.label }}</a>
            </div>
          </div>
        </aside>

        <main class="app-main">
          <!-- Advanced -->
          <section class="demo-section demo-section--advanced">
            <h2>高级组件 <Tag type="accent">Pro</Tag></h2>
            <p class="demo-section__lead">面向数据看板与业务页面的高级组件，组合使用可快速搭建成熟的中后台模板。</p>
            <Row :gutter="16">
              <Col v-for="card in statCards" :key="card.title" :span="24" :sm="12" :lg="6">
                <StatisticCard v-bind="card" />
              </Col>
            </Row>

            <Divider dashed>Steps & Timeline</Divider>
            <Row :gutter="24">
              <Col :span="24" :lg="12">
                <h3 class="demo-subtitle">Steps 步骤条</h3>
                <Steps v-model="stepCurrent" :items="stepItems" />
                <Toolbar style="margin-top: 16px">
                  <Button size="sm" variant="outline" :disabled="stepCurrent === 0" @click="stepCurrent--">上一步</Button>
                  <Button size="sm" :disabled="stepCurrent === stepItems.length - 1" @click="stepCurrent++">下一步</Button>
                  <Button size="sm" variant="ghost" @click="stepCurrent = 0">重置</Button>
                </Toolbar>
                <div class="demo-stack-gap" />
                <h3 class="demo-subtitle">Steps 垂直紧凑</h3>
                <Steps v-model="stepCurrent" direction="vertical" size="sm" :items="stepItems" />
              </Col>
              <Col :span="24" :lg="12">
                <h3 class="demo-subtitle">Timeline 时间线</h3>
                <Timeline :items="timelineItems" />
              </Col>
            </Row>

            <Divider dashed>CommandPalette</Divider>
            <div class="command-demo">
              <div class="command-demo__text">
                <strong>CommandPalette 命令面板</strong>
                <p>
                  按下 <kbd class="command-demo__kbd">⌘ K</kbd> / <kbd class="command-demo__kbd">Ctrl K</kbd>
                  随时打开全局命令面板，支持分组、模糊搜索、键盘导航与焦点管理。
                </p>
              </div>
              <Button @click="commandOpen = true">打开命令面板</Button>
            </div>
          </section>

          <!-- Sidebar & Navbar -->
          <section class="demo-section">
            <h2>Sidebar & Navbar <Tag type="accent">高级布局</Tag></h2>
            <p class="demo-section__lead">可用于中后台系统的侧边栏与顶部导航栏，支持分组、子菜单、徽标、折叠与移动端自适应菜单。</p>
            <div class="layout-demo">
              <div class="layout-demo__sidebar">
                <Sidebar
                  v-model="sidebarActive"
                  v-model:collapsed="sidebarCollapsed"
                  :items="sidebarItems"
                  :logo="nkuiHero"
                  title="NKUI Admin"
                  width="min(240px, 100%)"
                >
                  <template #footer="{ collapsed }">
                    <div class="sidebar-profile">
                      <Avatar text="NK" size="sm" status="online" />
                      <div v-if="!collapsed" class="sidebar-profile__info">
                        <span class="sidebar-profile__name">NKUI Admin</span>
                        <span class="sidebar-profile__role">超级管理员</span>
                      </div>
                    </div>
                  </template>
                </Sidebar>
              </div>
              <div class="layout-demo__main">
                <Navbar
                  v-model="navbarActive"
                  :items="navbarItems"
                  :logo="nkuiHero"
                  title="NKUI Console"
                >
                  <template #actions>
                    <Button size="sm" variant="outline">文档</Button>
                    <Avatar text="A" size="sm" status="online" ring />
                  </template>
                </Navbar>
                <div class="layout-demo__canvas">
                  <div class="layout-demo__canvas-head">
                    <div>
                      <span class="layout-demo__eyebrow">当前选中</span>
                      <strong>{{ sidebarCurrentLabel }} / {{ navbarCurrentLabel }}</strong>
                    </div>
                    <Tag type="success" variant="light">运行正常</Tag>
                  </div>
                  <div class="layout-demo__cards">
                    <div class="layout-demo__skeleton-card" />
                    <div class="layout-demo__skeleton-card" />
                    <div class="layout-demo__skeleton-card" />
                  </div>
                  <p class="layout-demo__hint">侧边栏点击折叠按钮可切换图标模式；导航栏在 ≤820px 自动切换为汉堡菜单。</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Button -->
          <section class="demo-section">
            <h2>Button <Tag>5 type × 4 variant × 3 size</Tag></h2>
      <Space vertical>
        <Space wrap>
          <Button v-for="t in types" :key="t" :type="t">{{ t }}</Button>
          <Button type="neutral">Neutral</Button>
        </Space>
        <Space wrap>
          <Button v-for="t in types" :key="'o-'+t" :type="t" variant="outline">{{ t }}</Button>
        </Space>
        <Space wrap>
          <Button v-for="t in types" :key="'g-'+t" :type="t" variant="ghost">{{ t }}</Button>
        </Space>
        <Space wrap>
          <Button variant="text">Text</Button>
          <Button type="danger" variant="text">Delete</Button>
        </Space>
        <Space wrap>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Space>
        <Space wrap>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button round>Round</Button>
          <Button block>Block</Button>
        </Space>
      </Space>
    </section>

    <!-- Input -->
    <section class="demo-section">
      <h2>Input</h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :lg="8"><Input v-model="v" placeholder="Basic" /></Col>
        <Col :span="24" :sm="12" :lg="8"><Input v-model="v" label="用户名" placeholder="With label" /></Col>
        <Col :span="24" :sm="12" :lg="8"><Input v-model="v" placeholder="Clearable" clearable /></Col>
        <Col :span="24" :sm="12" :lg="8"><Input v-model="v" placeholder="With prefix" prefix-icon="search" /></Col>
        <Col :span="24" :sm="12" :lg="8"><Input v-model="v" placeholder="Error" error="请输入有效内容" /></Col>
        <Col :span="24" :sm="12" :lg="8"><Input v-model="v" placeholder="Disabled" disabled /></Col>
      </Row>
    </section>

    <!-- Textarea -->
    <section class="demo-section">
      <h2>Textarea <Tag>文本域</Tag></h2>
      <Row :gutter="16">
        <Col :span="24" :md="12">
          <Textarea v-model="bio" label="个人简介" placeholder="请输入个人简介" clearable />
        </Col>
        <Col :span="24" :md="12">
          <Textarea v-model="bio" placeholder="禁用状态" disabled />
        </Col>
        <Col :span="24" :md="12">
          <Textarea v-model="bio" placeholder="错误状态" error="内容不能为空" />
        </Col>
        <Col :span="24" :md="12">
          <Textarea v-model="bio" size="lg" :rows="4" placeholder="大尺寸文本域" />
        </Col>
      </Row>
    </section>

    <!-- Tag -->
    <section class="demo-section">
      <h2>Tag</h2>
      <Space wrap>
        <Tag v-for="t in types" :key="t" :type="t" variant="light">{{ t }}</Tag>
        <Tag v-for="t in types" :key="'s-'+t" :type="t" variant="solid">{{ t }}</Tag>
      </Space>
      <Space wrap style="margin-top: 8px">
        <Tag v-for="t in types" :key="'o-'+t" :type="t" variant="outline">{{ t }}</Tag>
        <Tag closable>Closable</Tag>
        <Tag round>Round</Tag>
      </Space>
    </section>

    <!-- Badge -->
    <section class="demo-section">
      <h2>Badge</h2>
      <Space size="xl" wrap>
        <Badge variant="dot"><Button size="sm">Dot</Button></Badge>
        <Badge variant="count" :value="5"><Button size="sm">Count</Button></Badge>
        <Badge variant="count" :value="100"><Button size="sm">Overflow</Button></Badge>
        <Badge variant="text" value="new"><Button size="sm">Text</Button></Badge>
        <Badge variant="count" :value="3" type="success"><Button size="sm">Success</Button></Badge>
      </Space>
    </section>

    <!-- Switch -->
    <section class="demo-section">
      <h2>Switch</h2>
      <Space wrap>
        <Switch v-model="sw1" />
        <Switch v-model="sw1" label="With label" />
        <Switch v-model="sw2" size="sm" />
        <Switch v-model="sw2" size="lg" />
        <Switch disabled />
        <Switch loading />
      </Space>
    </section>

    <!-- Checkbox / Radio -->
    <section class="demo-section">
      <h2>Checkbox & Radio</h2>
      <Space wrap>
        <Checkbox v-model="cb">Checkbox</Checkbox>
        <Checkbox indeterminate>Indeterminate</Checkbox>
        <Checkbox disabled>Disabled</Checkbox>
      </Space>
      <Space wrap style="margin-top: 8px">
        <Radio v-model="rd" :value="1">Radio A</Radio>
        <Radio v-model="rd" :value="2">Radio B</Radio>
        <Radio disabled>Radio Disabled</Radio>
      </Space>
    </section>

    <!-- Select -->
    <section class="demo-section">
      <h2>Select</h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :lg="8">
          <Select v-model="sel" :options="selOpts" placeholder="Basic select" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Select v-model="selM" :options="selOpts" multiple placeholder="Multiple" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Select v-model="sel" :options="selOpts" filterable placeholder="Searchable" />
        </Col>
      </Row>
    </section>

    <!-- Avatar -->
    <section class="demo-section">
      <h2>Avatar <Tag>渐变头像 / 状态点</Tag></h2>
      <Space wrap align="center">
        <Avatar text="张" size="xs" />
        <Avatar text="李" size="sm" status="online" />
        <Avatar text="王" size="md" status="busy" ring />
        <Avatar text="赵" size="lg" status="away" />
        <Avatar icon="user" size="xl" status="online" />
        <Avatar variant="square" text="NK" size="md" />
        <Avatar variant="square" text="UI" size="lg" ring />
      </Space>
      <p class="demo-hint" style="margin-top: 12px">支持根据文字/名称自动分配主题色、在线/离开/忙碌状态点与描边光环。</p>
    </section>

    <!-- Card -->
    <section class="demo-section">
      <h2>Card</h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :lg="8">
          <Card variant="outlined">
            <p>Outlined card with some content</p>
          </Card>
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Card variant="elevated" hoverable>
            <p>Elevated hoverable card</p>
          </Card>
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Card variant="flat" hoverable>
            <template #header>卡片标题</template>
            <p>Card with header and footer</p>
            <template #footer><Button size="sm">操作</Button></template>
          </Card>
        </Col>
      </Row>
    </section>

    <!-- Divider & Space -->
    <section class="demo-section">
      <h2>Divider & Space</h2>
      <p>上方内容</p>
      <Divider />
      <p>下方内容</p>
      <Divider dashed>中间文字</Divider>
      <Space vertical>
        <span>行一</span>
        <span>行二</span>
      </Space>
    </section>

<!-- Row/Col -->
    <section class="demo-section">
      <h2>Grid (Row/Col) <Tag>响应式</Tag></h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :md="6"><div class="grid-box">xs 24 · sm 12 · md 6</div></Col>
        <Col :span="24" :sm="12" :md="6"><div class="grid-box">xs 24 · sm 12 · md 6</div></Col>
        <Col :span="24" :sm="12" :md="6"><div class="grid-box">xs 24 · sm 12 · md 6</div></Col>
        <Col :span="24" :sm="12" :md="6"><div class="grid-box">xs 24 · sm 12 · md 6</div></Col>
      </Row>
      <Row :gutter="16" style="margin-top:8px">
        <Col :span="24" :sm="8"><div class="grid-box">xs 24 · sm 8</div></Col>
        <Col :span="24" :sm="8"><div class="grid-box">xs 24 · sm 8</div></Col>
        <Col :span="24" :sm="8"><div class="grid-box">xs 24 · sm 8</div></Col>
      </Row>
    </section>

    <!-- Form -->
    <section class="demo-section">
      <h2>Form & FormItem <Tag>表单校验</Tag></h2>
      <Form ref="formRef" :model="formModel" :rules="formRules" label-position="left" @submit="onFormSubmit">
        <FormItem label="姓名" prop="name" required>
          <Input v-model="formModel.name" name="name" placeholder="请输入姓名" />
        </FormItem>
        <FormItem label="邮箱" prop="email" required>
          <Input v-model="formModel.email" name="email" placeholder="请输入邮箱" />
        </FormItem>
        <FormItem label="角色" prop="role" required>
          <Select v-model="formModel.role" :options="roleOptions" placeholder="请选择角色" />
        </FormItem>
        <FormItem label="备注" prop="remark">
          <Textarea v-model="formModel.remark" placeholder="选填" />
        </FormItem>
        <Toolbar>
          <Button native-type="submit">提交表单</Button>
          <Button variant="outline" @click="resetForm">重置</Button>
        </Toolbar>
      </Form>
    </section>

    <!-- Progress -->
    <section class="demo-section">
      <h2>Progress</h2>
      <Space vertical style="width:100%">
        <Progress :percent="65" />
        <Progress :percent="100" status="success" />
        <Progress :percent="45" status="exception" />
        <Progress :percent="30" striped />
        <Space wrap>
          <Progress :percent="75" variant="circle" size="sm" />
          <Progress :percent="60" variant="circle" />
          <Progress :percent="90" variant="circle" size="lg" status="success" />
        </Space>
      </Space>
    </section>

    <!-- Skeleton -->
    <section class="demo-section">
      <h2>Skeleton</h2>
      <Row :gutter="16">
        <Col :span="24" :md="8"><Skeleton variant="paragraph" :rows="4" /></Col>
        <Col :span="24" :md="4"><Skeleton variant="avatar" size="lg" /></Col>
        <Col :span="24" :md="8"><Skeleton variant="image" height="120px" /></Col>
      </Row>
    </section>

    <!-- Empty -->
    <section class="demo-section">
      <h2>Empty</h2>
      <Empty description="暂无数据">
        <Button size="sm">重新加载</Button>
      </Empty>
    </section>

    <!-- Breadcrumb -->
    <section class="demo-section">
      <h2>Breadcrumb</h2>
      <Breadcrumb :items="bcItems" />
    </section>

    <!-- PageHeader & Toolbar -->
    <section class="demo-section">
      <h2>PageHeader & Toolbar <Tag>页面模板</Tag></h2>
      <PageHeader title="用户管理" description="管理平台用户、角色与权限">
        <template #breadcrumb>
          <Breadcrumb :items="bcItems" />
        </template>
        <template #tags>
          <Tag type="success" size="sm">运行中</Tag>
        </template>
        <template #actions>
          <Button variant="outline">导出</Button>
          <Button>新建用户</Button>
        </template>
      </PageHeader>
      <Toolbar align="between">
        <Space wrap>
          <Input class="nk-toolbar__field" v-model="toolbarKeyword" placeholder="搜索用户" prefix-icon="search" clearable />
          <Input class="nk-toolbar__field" v-model="toolbarRole" placeholder="角色筛选" />
        </Space>
        <Button type="primary" size="sm">查询</Button>
      </Toolbar>
    </section>

    <!-- Tabs -->
    <section class="demo-section">
      <h2>Tabs</h2>
      <Tabs :items="tabItems" variant="line" />
      <Divider />
      <Tabs :items="tabItems" variant="card" />
      <Divider />
      <Tabs :items="tabItems" variant="segment" />
    </section>

    <!-- Pagination -->
    <section class="demo-section">
      <h2>Pagination</h2>
      <Pagination v-model="page" :total="200" :page-size-options="[10, 20, 50]" />
      <Pagination v-model="page2" :total="200" size="sm" />
    </section>

    <!-- Table -->
    <section class="demo-section">
      <h2>Table <Tag>响应式表格</Tag></h2>
      <Table
        v-model:selection="tableSelection"
        :columns="tableColumns"
        :data="tableData"
        row-key="id"
        selectable
        striped
        bordered
        :loading="tableLoading"
        row-clickable
        @row-click="onTableRowClick"
        @sort-change="onTableSort"
      >
        <template #cell-status="{ row }">
          <Tag :type="row.status === '启用' ? 'success' : 'warning'" size="sm" variant="light">{{ row.status }}</Tag>
        </template>
      </Table>
      <Toolbar style="margin-top: 12px">
        <Button size="sm" variant="outline" @click="tableLoading = !tableLoading">
          {{ tableLoading ? '停止加载' : '模拟加载' }}
        </Button>
        <span v-if="tableSelection.length" class="demo-hint">已选择 {{ tableSelection.length }} 项</span>
      </Toolbar>
    </section>

    <!-- Dialog -->
    <section class="demo-section">
      <h2>Dialog & Modal <Tag type="accent">高级弹窗</Tag></h2>
      <Space wrap>
        <Button @click="dlgOpen = true">打开 Dialog</Button>
        <Button type="danger" variant="outline" @click="modalOpen = true">高级确认弹窗</Button>
      </Space>
      <Dialog v-model:visible="dlgOpen" title="确认操作">
        <p>确定要执行此操作吗？</p>
      </Dialog>
      <Modal
        v-model="modalOpen"
        title="删除确认"
        type="danger"
        confirm-text="确认删除"
        :before-confirm="onBeforeModalConfirm"
        @confirm="onModalConfirm"
      >
        <p>确定要删除该配置吗？此操作不可恢复。</p>
        <p>确认后将同步移除关联的权限规则与缓存数据。</p>
      </Modal>
    </section>

    <!-- Drawer -->
    <section class="demo-section">
      <h2>Drawer</h2>
      <Space wrap>
        <Button @click="openDrawer('left')">Left</Button>
        <Button @click="openDrawer('right')">Right</Button>
        <Button @click="openDrawer('top')">Top</Button>
        <Button @click="openDrawer('bottom')">Bottom</Button>
      </Space>
      <Drawer v-model:visible="drVisible" :direction="drDir" title="抽屉标题">
        <p>抽屉内容</p>
      </Drawer>
    </section>

    <!-- Toast / Message -->
    <section class="demo-section">
      <h2>Toast & Message <Tag>增强提示</Tag></h2>
      <Space wrap>
        <Button @click="showMsg('info')">Info</Button>
        <Button type="success" @click="showMsg('success')">Success</Button>
        <Button type="warning" @click="showMsg('warning')">Warning</Button>
        <Button type="danger" @click="showMsg('error')">Error</Button>
        <Button variant="outline" @click="showAdvancedToast">带操作 + 进度</Button>
        <Button variant="outline" @click="showLoadingToast">Loading Toast</Button>
        <Button variant="outline" @click="showBottomToast">底部 Toast</Button>
      </Space>
    </section>

    <!-- Tooltip -->
    <section class="demo-section">
      <h2>Tooltip</h2>
      <Space wrap>
        <Tooltip content="顶部提示"><Button size="sm">Top</Button></Tooltip>
        <Tooltip content="底部提示" placement="bottom"><Button size="sm">Bottom</Button></Tooltip>
      </Space>
    </section>

    <!-- Popover -->
    <section class="demo-section">
      <h2>Popover</h2>
      <Popover content="这是一段弹出内容">
        <template #reference><Button>Click me</Button></template>
      </Popover>
    </section>

    <!-- Loading -->
    <section class="demo-section">
      <h2>Loading</h2>
      <Space wrap>
        <Loading size="sm" />
        <Loading size="md" />
        <Loading size="lg" />
        <Loading variant="bar" />
      </Space>
    </section>

    <!-- ProfileCard -->
    <section class="demo-section">
      <h2>ProfileCard</h2>
      <ProfileCard name="张三" title="高级工程师" description="专注于前端开发与设计系统" avatar="" />
      <Divider />
      <ProfileCard name="李四" title="产品经理" size="sm" />
      <Divider />
      <ProfileCard name="王五" title="设计师" size="lg" variant="elevated" />
    </section>

    <!-- Login -->
    <section class="demo-section">
      <h2>Login <Tag>登录表单</Tag></h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :lg="8">
          <Login size="sm" variant="card" @submit="onLoginSubmit" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Login size="md" variant="card" title="欢迎回来" subtitle="请输入您的账号信息" @submit="onLoginSubmit" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Login size="lg" variant="plain" submit-text="Sign In" submit-type="accent" @submit="onLoginSubmit" />
        </Col>
      </Row>
    </section>

    <!-- Register -->
    <section class="demo-section">
      <h2>Register <Tag>注册表单</Tag></h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :lg="8">
          <Register size="sm" variant="card" @submit="onRegisterSubmit" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Register size="md" variant="card" title="创建账号" subtitle="填写信息完成注册" @submit="onRegisterSubmit" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Register size="lg" variant="plain" submit-text="Sign Up" submit-type="accent" @submit="onRegisterSubmit" />
        </Col>
      </Row>
    </section>

    <!-- Profile -->
    <section class="demo-section">
      <h2>Profile <Tag>个人信息</Tag></h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :lg="8">
          <Profile name="张三" title="高级工程师" email="zhangsan@example.com" size="sm" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Profile name="李四" title="产品经理" email="lisi@example.com" size="md" variant="elevated"
            :stats="[{label:'项目',value:12},{label:'团队',value:3},{label:'动态',value:48}]" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Profile name="王五" title="UI 设计师" email="wangwu@example.com" size="lg" variant="flat"
            :stats="[{label:'作品',value:86},{label:'粉丝',value:234},{label:'点赞',value:1024}]" />
        </Col>
      </Row>
    </section>

    <!-- List -->
    <section class="demo-section">
      <h2>List <Tag>列表组件</Tag></h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :lg="8">
          <List :data="listData" size="sm" @item-click="onListItemClick" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <List :data="listData" size="md" bordered :item-avatar="'avatar'" :item-arrow="true" @item-click="onListItemClick" />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <List :data="[]" empty-text="暂无数据，请稍后再试" />
        </Col>
      </Row>
      <Divider dashed>ListItem</Divider>
      <ListItem title="独立列表项" description="ListItem 基础用法" arrow clickable @click="onListItemClick({ title: '独立列表项' }, 0)" />
    </section>

    <!-- ProductCard & ProductList -->
    <section class="demo-section">
      <h2>ProductCard & ProductList <Tag>商品</Tag></h2>
      <Row :gutter="16">
        <Col :span="24" :md="12">
          <ProductCard
            title="无线降噪耳机"
            status="热销"
            description="主动降噪，长续航"
            :stock="32"
            :price="399"
            :tags="['数码', '新品']"
            clickable
          />
        </Col>
        <Col :span="24" :md="12">
          <ProductList :data="productData" layout="grid" bordered clickable @item-click="onProductClick" />
        </Col>
      </Row>
    </section>

    <!-- TodoTask & TodoTaskList -->
    <section class="demo-section">
      <h2>TodoTask & TodoTaskList <Tag>待办</Tag></h2>
      <Row :gutter="16">
        <Col :span="24" :md="12">
          <TodoTask title="完成 NKUI 文档" category="work" due-date="今天" :checked="false" size="lg" />
          <TodoTask style="margin-top: 8px" title="设计评审" category="urgent" due-date="明天" :checked="true" />
        </Col>
        <Col :span="24" :md="12">
          <TodoTaskList :data="todoData" bordered @checked-change="onTodoCheckedChange" />
        </Col>
      </Row>
    </section>

    <!-- TopNav -->
    <section class="demo-section">
      <h2>TopNav</h2>
      <TopNav v-model="activeNav" :items="navItems" logo="NKUI" />
    </section>

    <!-- BottomTab -->
    <section class="demo-section">
      <h2>BottomTab</h2>
      <BottomTab v-model="activeTab" :items="bottomTabItems" />
      <Divider />
      <Space wrap>
        <Button size="sm" variant="outline" @click="fixedTabVisible = !fixedTabVisible">
          {{ fixedTabVisible ? '隐藏 Fixed BottomTab' : '显示 Fixed BottomTab' }}
        </Button>
        <span class="demo-hint">Fixed 模式将固定在视口底部</span>
      </Space>
      <BottomTab v-if="fixedTabVisible" v-model="activeTab" :items="bottomTabItems" fixed />
    </section>

    <!-- Calendar -->
    <section class="demo-section">
      <h2>Calendar</h2>
      <Calendar />
    </section>

    <!-- FileUpload -->
    <section class="demo-section">
      <h2>FileUpload</h2>
      <Space vertical>
        <FileUpload multiple variant="button" />
        <FileUpload multiple variant="drag" />
        <FileUpload variant="text" />
      </Space>
    </section>

    <!-- ImageUpload -->
    <section class="demo-section">
      <h2>ImageUpload</h2>
      <ImageUpload v-model="images" :max-count="9" />
    </section>

    <!-- VideoPlayer -->
    <section class="demo-section">
      <h2>VideoPlayer</h2>
      <VideoPlayer
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        poster="https://www.w3schools.com/html/img_girl.jpg"
        width="100%"
        max-width="400px"
      />
    </section>

    <!-- ImageGallery -->
    <section class="demo-section">
      <h2>ImageGallery</h2>
      <ImageGallery
        :images="galleryImages"
        :columns="5"
        :max-count="9"
      />
    </section>

    <!-- Weather -->
    <section class="demo-section">
      <h2>Weather</h2>
      <Row :gutter="16">
        <Col :span="24" :sm="12" :lg="8">
          <Weather
            city="北京"
            temperature="26"
            weather="晴"
            :humidity="60"
            wind="3级 东南风"
            :temp-high="28"
            :temp-low="18"
          />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Weather
            city="上海"
            temperature="22"
            weather="多云"
            size="sm"
          />
        </Col>
        <Col :span="24" :sm="12" :lg="8">
          <Weather loading />
        </Col>
      </Row>
    </section>

    <!-- ImageCarousel -->
    <section class="demo-section">
      <h2>ImageCarousel</h2>
      <ImageCarousel
        :images="carouselImages"
        :auto-play="true"
        :interval="3000"
        :preview="true"
        width="100%"
        height="320px"
      />
    </section>

    <!-- PdfViewer -->
    <section class="demo-section">
      <h2>PdfViewer</h2>
      <PdfViewer src="/sample.pdf" height="400px" />
    </section>

    <!-- MarkdownViewer -->
    <section class="demo-section">
      <h2>MarkdownViewer</h2>
      <MarkdownViewer :content="markdownContent" />
    </section>

    <!-- MusicPlayer -->
    <section class="demo-section">
      <h2>MusicPlayer</h2>
      <Space vertical>
        <MusicPlayer
          src="/sample.wav"
          title="晴天"
          artist="周杰伦"
          size="sm"
          :duration="6"
        />
        <MusicPlayer
          src="/sample.wav"
          title="七里香"
          artist="周杰伦"
          size="md"
          :duration="6"
        />
        <MusicPlayer
          src="/sample.wav"
          title="夜曲"
          artist="周杰伦"
          size="lg"
          :duration="6"
        />
      </Space>
    </section>
        </main>
      </div>
    </div>

    <CommandPalette v-model="commandOpen" :items="commandItems" @select="onCommandSelect" />
    <ThemeCustomizer v-model="themePanelOpen" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useTheme } from './composables/useTheme'
import {
  NkIcon as Icon,
  NkButton as Button,
  NkInput as Input,
  NkTag as Tag,
  NkBadge as Badge,
  NkSwitch as Switch,
  NkCheckbox as Checkbox,
  NkRadio as Radio,
  NkSelect as Select,
  NkAvatar as Avatar,
  NkCard as Card,
  NkDivider as Divider,
  NkSpace as Space,
  NkRow as Row,
  NkCol as Col,
  NkProgress as Progress,
  NkSkeleton as Skeleton,
  NkEmpty as Empty,
  NkBreadcrumb as Breadcrumb,
  NkTabs as Tabs,
  NkPagination as Pagination,
  NkDialog as Dialog,
  NkDrawer as Drawer,
  NkLoading as Loading,
  NkTooltip as Tooltip,
  NkPopover as Popover,
  NkProfileCard as ProfileCard,
  NkLogin as Login,
  NkRegister as Register,
  NkProfile as Profile,
  NkList as List,
  NkTopNav as TopNav,
  NkBottomTab as BottomTab,
  NkCalendar as Calendar,
  NkFileUpload as FileUpload,
  NkImageUpload as ImageUpload,
  NkVideoPlayer as VideoPlayer,
  NkImageGallery as ImageGallery,
  NkWeather as Weather,
  NkImageCarousel as ImageCarousel,
  NkPdfViewer as PdfViewer,
  NkMarkdownViewer as MarkdownViewer,
  NkMusicPlayer as MusicPlayer,
  NkTable as Table,
  NkForm as Form,
  NkFormItem as FormItem,
  NkPageHeader as PageHeader,
  NkToolbar as Toolbar,
  NkTextarea as Textarea,
  NkListItem as ListItem,
  NkProductCard as ProductCard,
  NkProductList as ProductList,
  NkTodoTask as TodoTask,
  NkTodoTaskList as TodoTaskList,
  NkStatisticCard as StatisticCard,
  NkSteps as Steps,
  NkTimeline as Timeline,
  NkCommandPalette as CommandPalette,
  NkThemeCustomizer as ThemeCustomizer,
  NkSidebar as Sidebar,
  NkNavbar as Navbar,
  NkModal as Modal,
  NKMessage,
} from './components'

import { addIcon } from './utils/icon-registry'
import nkuiHero from '../../AllDocs/public/nkui-hero.svg'

const { theme, toggleTheme } = useTheme()

addIcon('sun', '<svg viewBox="0 0 16 16"><path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"/></svg>')
addIcon('moon', '<svg viewBox="0 0 16 16"><path d="M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278z"/></svg>')

const types = ['primary', 'success', 'warning', 'danger'] as const
const v = ref('')
const bio = ref('')
const sw1 = ref(true)
const sw2 = ref(false)
const cb = ref(false)
const rd = ref(1)
const images = ref<string[]>([])
const carouselImages = [
  'https://picsum.photos/id/1/800/500',
  'https://picsum.photos/id/10/800/500',
  'https://picsum.photos/id/20/800/500',
  'https://picsum.photos/id/30/800/500',
  'https://picsum.photos/id/40/800/500',
]
const galleryImages = [
  'https://picsum.photos/id/1/400/400',
  'https://picsum.photos/id/10/400/400',
  'https://picsum.photos/id/20/400/400',
  'https://picsum.photos/id/30/400/400',
  'https://picsum.photos/id/40/400/400',
  'https://picsum.photos/id/50/400/400',
  'https://picsum.photos/id/60/400/400',
  'https://picsum.photos/id/70/400/400',
  'https://picsum.photos/id/80/400/400',
  'https://picsum.photos/id/90/400/400',
]
const navItems = [
  { label: '首页', value: 'home' },
  { label: '组件', value: 'components' },
  { label: '关于', value: 'about' },
]
const bottomTabItems = [
  { label: '首页', value: 'home', icon: 'home' },
  { label: '发现', value: 'discover', icon: 'search' },
  { label: '消息', value: 'messages', icon: 'info', badge: 3 },
  { label: '我的', value: 'profile', icon: 'user' },
]
const sel = ref()
const selM = ref([])
const selOpts = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
  { label: '选项 C', value: 'c', disabled: true },
  { label: '选项 D', value: 'd' },
]
const bcItems = [
  { label: '首页', to: '/' },
  { label: '文档', to: '/docs' },
  { label: '组件' },
]
const tabItems = [
  { label: 'Tab 1', value: 1 },
  { label: 'Tab 2', value: 2 },
  { label: 'Tab 3', value: 3, disabled: true },
  { label: 'Tab 4', value: 4 },
]
const page = ref(1)
const page2 = ref(1)
const activeNav = ref('home')
const activeTab = ref('home')
const fixedTabVisible = ref(false)
const dlgOpen = ref(false)
const modalOpen = ref(false)
const drVisible = ref(false)
const drDir = ref<'left' | 'right' | 'top' | 'bottom'>('right')

const sidebarCollapsed = ref(false)
const sidebarActive = ref<string | number>('dashboard')
const navbarActive = ref<string | number>('overview')
const sidebarItems = [
  { key: 'dashboard', label: '工作台', icon: 'home', group: '概览' },
  { key: 'analytics', label: '数据分析', icon: 'chart', group: '概览', badge: 'NEW' },
  {
    key: 'users',
    label: '用户管理',
    icon: 'user',
    group: '业务管理',
    children: [
      { key: 'users-list', label: '用户列表' },
      { key: 'users-role', label: '角色权限' },
    ],
  },
  {
    key: 'products',
    label: '商品管理',
    icon: 'box',
    group: '业务管理',
    children: [
      { key: 'products-list', label: '商品列表' },
      { key: 'products-category', label: '分类管理' },
    ],
  },
  { key: 'orders', label: '订单中心', icon: 'layers', group: '业务管理', badge: 12 },
  { key: 'settings', label: '系统设置', icon: 'settings', group: '系统' },
]
const navbarItems = [
  { key: 'overview', label: '概览', icon: 'home' },
  {
    key: 'components',
    label: '组件',
    icon: 'grid',
    children: [
      { key: 'advanced', label: '高级组件', icon: 'star', description: '数据看板与流程组件' },
      { key: 'data', label: '表单与表格', icon: 'layers', description: 'Form / Table 页面模板' },
      { key: 'theme', label: '主题定制', icon: 'settings', description: '品牌色、渐变与效果' },
    ],
  },
  { key: 'resources', label: '资源', icon: 'file', badge: 3 },
  { key: 'about', label: '关于', icon: 'info' },
]

function findItemLabel(items: any[], key: string | number): string {
  for (const item of items) {
    if (item.key === key) return item.label
    if (item.children?.length) {
      const found = findItemLabel(item.children, key)
      if (found) return found
    }
  }
  return ''
}

const sidebarCurrentLabel = computed(() => findItemLabel(sidebarItems, sidebarActive.value) || '工作台')
const navbarCurrentLabel = computed(() => findItemLabel(navbarItems, navbarActive.value) || '概览')

function onBeforeModalConfirm() {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => resolve(true), 900)
  })
}

function onModalConfirm() {
  NKMessage.success('配置已删除')
}

const toolbarKeyword = ref('')
const toolbarRole = ref('')

const formRef = ref<any>(null)
const formModel = reactive({
  name: '',
  email: '',
  role: '',
  remark: '',
})
const formRules = {
  name: [{ required: true, message: '请输入姓名' }],
  email: [
    { required: true, message: '请输入邮箱' },
    { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '邮箱格式不正确' },
  ],
  role: [{ required: true, message: '请选择角色' }],
}
const roleOptions = [
  { label: '管理员', value: 'admin' },
  { label: '普通用户', value: 'user' },
]

function onFormSubmit(model: Record<string, any>) {
  NKMessage.success(`提交成功: ${model.name}`)
}

function resetForm() {
  formRef.value?.resetFields()
}

const tableColumns = [
  { key: 'name', title: '姓名', sortable: true },
  { key: 'role', title: '角色' },
  { key: 'status', title: '状态' },
  { key: 'score', title: '评分', align: 'right' as const, sortable: true, width: 90 },
]
const tableData = [
  { id: 1, name: '张三', role: '管理员', status: '启用', score: 98 },
  { id: 2, name: '李四', role: '编辑', status: '启用', score: 86 },
  { id: 3, name: '王五', role: '访客', status: '停用', score: 72 },
  { id: 4, name: '赵六', role: '编辑', status: '启用', score: 91 },
]
const tableSelection = ref<any[]>([])
const tableLoading = ref(false)

function onTableRowClick(row: any) {
  NKMessage.info(`点击行: ${row.name}`)
}

function onTableSort(payload: { key: string; order: string | null }) {
  NKMessage.info(`排序: ${payload.key} ${payload.order ?? ''}`)
}

const productData = [
  { title: '机械键盘', status: '新品', description: '87 键热插拔', stock: 18, price: 299, tags: ['数码'] },
  { title: '桌面音箱', status: '热销', description: '2.0 声道', stock: 6, price: 199, tags: ['影音'] },
]
const todoData = [
  { title: '整理需求文档', category: 'work', dueDate: '今天', checked: false },
  { title: '代码评审', category: 'urgent', dueDate: '明天', checked: true },
  { title: '健身 30 分钟', category: 'health', dueDate: '今晚', checked: false },
]

function onProductClick(item: any) {
  NKMessage.info(`查看商品: ${item.title}`)
}

function onTodoCheckedChange(item: any, _index: number, checked: boolean) {
  NKMessage.info(`${item.title}: ${checked ? '已完成' : '未完成'}`)
}

const markdownContent = [
  '# Hello NKUI',
  '',
  'This is **bold** and *italic* text.',
  '',
  '- Item 1',
  '- Item 2',
  '- Item 3',
  '',
  '> A blockquote example.',
  '',
  '`inline code` and a [link](https://example.com).',
].join('\n')

function openDrawer(dir: string) {
  drDir.value = dir as any
  drVisible.value = true
}

function showMsg(type: string) {
  const fn = (NKMessage as any)[type]
  if (fn) fn(`这是一条 ${type} 消息`)
}

function showAdvancedToast() {
  NKMessage.success({
    title: '更新完成',
    content: '组件库已更新到最新版本',
    position: 'top-right',
    duration: 5000,
    closable: true,
    showProgress: true,
    actionText: '撤销',
    onAction: () => NKMessage.info('已撤销本次操作'),
  })
}

let loadingToastClose: (() => void) | null = null

function showLoadingToast() {
  if (loadingToastClose) loadingToastClose()
  const close = NKMessage.loading({ content: '正在保存配置...', position: 'top-right', duration: 0 })
  loadingToastClose = close
  setTimeout(() => {
    close()
    if (loadingToastClose === close) loadingToastClose = null
    NKMessage.success({ content: '保存成功', position: 'top-right' })
  }, 1600)
}

function showBottomToast() {
  NKMessage.info({ content: '这是一条底部提示消息', position: 'bottom', showProgress: true, duration: 3000 })
}

const listData = [
  { title: '项目 Alpha', description: '前端重构与设计系统迁移', avatar: '' },
  { title: '项目 Beta', description: '后端 API 性能优化', avatar: '' },
  { title: '项目 Gamma', description: '移动端适配与测试', avatar: '' },
  { title: '项目 Delta', description: '用户反馈收集与分析', avatar: '' },
]

function onLoginSubmit(data: any) {
  NKMessage.info(`登录: ${data.username}`)
}

function onRegisterSubmit(data: any) {
  NKMessage.success(`注册成功: ${data.username}`)
}

function onListItemClick(item: any, index: number) {
  NKMessage.info(`点击: ${item.title}`)
}

// ---- Advanced components ----
type StatCard = {
  title: string
  subtitle?: string
  value: number
  prefix?: string
  suffix?: string
  precision?: number
  trend?: number
  trendLabel?: string
  footnote?: string
  icon: string
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'accent'
  sparkline?: number[]
}

const statCards: StatCard[] = [
  {
    title: '总收入',
    subtitle: '本月累计',
    value: 128650,
    prefix: '¥',
    trend: 12.5,
    trendLabel: '较上月',
    icon: 'chart',
    color: 'primary',
    sparkline: [12, 18, 15, 24, 22, 30, 28, 36],
  },
  {
    title: '活跃用户',
    subtitle: '近 7 日',
    value: 8642,
    trend: 8.2,
    trendLabel: '较上周',
    icon: 'user',
    color: 'success',
    sparkline: [20, 22, 21, 25, 24, 29, 31, 34],
  },
  {
    title: '订单转化率',
    subtitle: '核心漏斗',
    value: 63.8,
    suffix: '%',
    precision: 1,
    trend: -2.1,
    trendLabel: '较昨日',
    icon: 'layers',
    color: 'warning',
    sparkline: [42, 40, 44, 39, 38, 36, 35, 34],
  },
  {
    title: '服务可用性',
    subtitle: '过去 30 天',
    value: 99.98,
    suffix: '%',
    precision: 2,
    trend: 0,
    trendLabel: '保持稳定',
    icon: 'shield',
    color: 'info',
    sparkline: [30, 30, 31, 30, 31, 30, 30, 31],
  },
]

const stepItems = [
  { title: '填写基础信息', description: '创建账号与组织资料' },
  { title: '配置权限角色', description: '分配管理员与成员' },
  { title: '邀请团队成员', description: '通过邮箱批量邀请' },
  { title: '完成初始化', description: '进入工作台开始使用' },
]

const stepCurrent = ref(1)

const timelineItems = [
  { title: '发布了 v1.0.0-alpha', content: '完成 Vue3、小程序与 Flutter 基础组件库的首轮架构搭建。', time: '09:30', type: 'primary' as const, icon: 'star' },
  { title: '代码评审通过', content: 'Form 异步校验与 Table 响应式卡片布局已通过评审。', time: '11:15', type: 'success' as const, icon: 'check' },
  { title: '新增高级组件', content: 'CommandPalette、StatisticCard、Steps、Timeline 已加入组件库。', time: '14:20', type: 'info' as const, icon: 'layers' },
  { title: '待处理：主题细节回归', content: '需要进一步检查深色模式下的图表配色与对比度。', time: '今天 17:00', type: 'warning' as const, icon: 'clock' },
]

// ---- Showcase navigation / command palette ----
type CommandEntry = {
  id: string
  label: string
  description?: string
  group?: string
  icon?: string
  keywords?: string[]
  action?: 'theme' | 'theme-customizer' | 'dialog' | 'top' | 'fixed-tab'
  target?: string
}

type NavGroup = {
  name: string
  items: { id: string; label: string }[]
}

const commandOpen = ref(false)
const themePanelOpen = ref(false)
const navGroups = ref<NavGroup[]>([])
const activeSection = ref('')
let prefersReducedMotion = false

const sectionTotal = computed(() =>
  navGroups.value.reduce((total, group) => total + group.items.length, 0),
)

const categoryIcon: Record<string, string> = {
  高级组件: 'star',
  页面模板: 'layers',
  基础组件: 'grid',
  数据与导航: 'chart',
  反馈与浮层: 'bell',
  业务组件: 'user',
  上传与媒体: 'image',
}

const navCategoryRules: { name: string; match: RegExp }[] = [
  { name: '高级组件', match: /^(高级组件|Sidebar)/ },
  { name: '页面模板', match: /^(Form|PageHeader)/ },
  { name: '基础组件', match: /^(Button|Input|Textarea|Tag|Badge|Switch|Checkbox|Radio|Select|Avatar|Card|Divider|Grid|Progress|Skeleton|Empty)/ },
  { name: '数据与导航', match: /^(Table|List|Tabs|Pagination|Breadcrumb|Calendar)/ },
  { name: '反馈与浮层', match: /^(Dialog|Drawer|Toast|Tooltip|Popover|Loading)/ },
  { name: '业务组件', match: /^(ProfileCard|Login|Register|Profile|ProductCard|TodoTask|TopNav|BottomTab)/ },
  { name: '上传与媒体', match: /^(FileUpload|ImageUpload|VideoPlayer|ImageGallery|Weather|ImageCarousel|PdfViewer|MarkdownViewer|MusicPlayer)/ },
]

const commandItems = computed<CommandEntry[]>(() => {
  const navEntries: CommandEntry[] = navGroups.value.flatMap((group) =>
    group.items.map((item) => ({
      id: `nav-${item.id}`,
      label: item.label,
      description: `跳转到「${group.name}」· ${item.label} 演示`,
      group: '组件导航',
      icon: categoryIcon[group.name] || 'grid',
      keywords: [group.name, item.label],
      target: item.id,
    })),
  )
  const actions: CommandEntry[] = [
    {
      id: 'action-theme',
      label: theme.value === 'dark' ? '切换到浅色模式' : '切换到深色模式',
      description: '切换演示页面主题',
      group: '快捷操作',
      icon: theme.value === 'dark' ? 'sun' : 'moon',
      keywords: ['theme', 'dark', 'light', '主题', '深色', '浅色'],
      action: 'theme',
    },
    {
      id: 'action-theme-customizer',
      label: '主题定制',
      description: '调整主题色、渐变、圆角、模糊与阴影',
      group: '快捷操作',
      icon: 'settings',
      keywords: ['theme', 'custom', 'color', 'gradient', '主题', '配色', '定制', '圆角', '阴影'],
      action: 'theme-customizer',
    },
    {
      id: 'action-dialog',
      label: '打开对话框',
      description: '演示 Dialog 组件与焦点管理',
      group: '快捷操作',
      icon: 'box',
      keywords: ['dialog', 'modal', '弹窗'],
      action: 'dialog',
    },
    {
      id: 'action-fixed-tab',
      label: fixedTabVisible.value ? '隐藏 Fixed BottomTab' : '显示 Fixed BottomTab',
      description: '切换底部固定导航演示',
      group: '快捷操作',
      icon: 'home',
      keywords: ['bottomtab', 'fixed', '底部导航'],
      action: 'fixed-tab',
    },
    {
      id: 'action-top',
      label: '回到顶部',
      description: '滚动到页面顶部',
      group: '快捷操作',
      icon: 'arrow-left',
      keywords: ['top', '回到顶部'],
      action: 'top',
    },
  ]
  return [...navEntries, ...actions]
})

function setupNavigation() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('.demo-section'))
  const groups: NavGroup[] = []
  sections.forEach((section, index) => {
    const id = `nk-section-${index}`
    section.id = id
    const heading = section.querySelector('h2')
    const label = (heading?.firstChild?.textContent || heading?.textContent || `区块 ${index + 1}`).trim()
    const category = navCategoryRules.find((rule) => rule.match.test(label))?.name || '其他'
    let group = groups.find((item) => item.name === category)
    if (!group) {
      group = { name: category, items: [] }
      groups.push(group)
    }
    group.items.push({ id, label })
  })
  const order = [...navCategoryRules.map((rule) => rule.name), '其他']
  groups.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))
  navGroups.value = groups
  activeSection.value = sections[0]?.id || ''
}

function onWindowScroll() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('.demo-section'))
  if (!sections.length) return
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    activeSection.value = sections[sections.length - 1].id
    return
  }
  let current = sections[0].id
  for (const section of sections) {
    const rect = section.getBoundingClientRect()
    if (rect.top <= 150) current = section.id
    else break
  }
  activeSection.value = current
}

function scrollToSection(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  activeSection.value = id
  target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
}

function scrollToFirstSection() {
  const first = navGroups.value[0]?.items[0]?.id
  if (first) scrollToSection(first)
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
}

function onCommandSelect(item: any) {
  if (item.action === 'theme') {
    toggleTheme()
    return
  }
  if (item.action === 'theme-customizer') {
    themePanelOpen.value = true
    return
  }
  if (item.action === 'dialog') {
    dlgOpen.value = true
    return
  }
  if (item.action === 'fixed-tab') {
    fixedTabVisible.value = !fixedTabVisible.value
    return
  }
  if (item.action === 'top') {
    scrollToTop()
    return
  }
  if (item.target) scrollToSection(item.target)
}

onMounted(() => {
  prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  setupNavigation()
  window.addEventListener('scroll', onWindowScroll, { passive: true })
  onWindowScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onWindowScroll)
})
</script>

<style lang="scss">
.app-shell {
  min-height: 100vh;
  color: $nk-color-neutral-800;
  background:
    radial-gradient(1100px 520px at 85% -10%, color-mix(in srgb, $nk-color-primary-500 10%, transparent), transparent 65%),
    radial-gradient(900px 480px at -10% 8%, color-mix(in srgb, $nk-color-accent 7%, transparent), transparent 60%),
    $nk-color-neutral-50;
  transition: color 0.3s, background-color 0.3s;
}

.app-topbar {
  position: sticky;
  top: 0;
  z-index: $nk-z-sticky;
  border-bottom: 1px solid color-mix(in srgb, $nk-color-neutral-200 80%, transparent);
  background: color-mix(in srgb, $nk-color-neutral-0 82%, transparent);
  backdrop-filter: blur($nk-blur-lg) saturate(140%);
  -webkit-backdrop-filter: blur($nk-blur-lg) saturate(140%);

  &__inner {
    display: flex;
    align-items: center;
    gap: 16px;
    max-width: 1520px;
    height: 56px;
    margin: 0 auto;
    padding: 0 20px;
  }

  &__brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 0;
    border: none;
    background: transparent;
    font-family: inherit;
    cursor: pointer;
    color: $nk-color-neutral-900;
    flex-shrink: 0;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-left: auto;
    flex-shrink: 0;
  }
}

.app-brand-mark {
  display: block;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 4px 14px color-mix(in srgb, $nk-color-accent 32%, transparent);
}

.app-brand-text {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;

  span {
    margin-left: 2px;
    font-weight: 500;
    color: $nk-color-neutral-500;
    font-size: 12px;
  }
}

.app-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  max-width: 440px;
  height: 34px;
  margin: 0 auto;
  padding: 0 10px 0 12px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 70%, transparent);
  border-radius: $nk-radius-full;
  background: color-mix(in srgb, $nk-color-neutral-50 75%, $nk-color-neutral-0);
  color: $nk-color-neutral-500;
  font-family: inherit;
  font-size: $nk-font-size-sm;
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease, color 0.18s ease;

  &:hover {
    border-color: color-mix(in srgb, $nk-color-primary-500 45%, $nk-color-neutral-300);
    background: $nk-color-neutral-0;
    color: $nk-color-neutral-700;
  }

  &__text {
    flex: 1;
    min-width: 0;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  kbd {
    display: inline-flex;
    align-items: center;
    height: 20px;
    padding: 0 6px;
    border: 1px solid color-mix(in srgb, $nk-color-neutral-300 70%, transparent);
    border-radius: $nk-radius-sm;
    background: $nk-color-neutral-0;
    color: $nk-color-neutral-400;
    font-family: $nk-font-family-mono;
    font-size: 10px;
    line-height: 1;
    white-space: nowrap;
  }
}

.app-version {
  font-size: $nk-font-size-xs;
  color: $nk-color-neutral-400;
  white-space: nowrap;
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-300 70%, transparent);
  border-radius: $nk-radius-full;
  background: $nk-color-neutral-0;
  cursor: pointer;
  color: $nk-color-neutral-700;
  transition: all $nk-duration-fast $nk-easing-ease;

  &:hover {
    background: $nk-color-neutral-100;
    color: $nk-color-neutral-900;
  }

  &:focus-visible {
    outline: 2px solid $nk-color-primary-500;
    outline-offset: 2px;
  }
}

.app {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 28px 20px 64px;
  transition: color 0.3s, background-color 0.3s;

  @media (min-width: 1920px) {
    max-width: 1760px;
  }

  @media (min-width: 2560px) {
    max-width: 2200px;
  }

  @media (max-width: 640px) {
    padding: 16px 12px 48px;
  }
}

.app-hero {
  position: relative;
  overflow: hidden;
  margin-bottom: 24px;
  padding: 40px 44px;
  border: 1px solid color-mix(in srgb, $nk-color-primary-500 22%, $nk-color-neutral-200);
  border-radius: 24px;
  background:
    linear-gradient(135deg, color-mix(in srgb, $nk-color-primary-500 11%, $nk-color-neutral-0) 0%, $nk-color-neutral-0 46%, color-mix(in srgb, $nk-color-accent 10%, $nk-color-neutral-0) 100%);
  box-shadow: 0 20px 60px color-mix(in srgb, #0f172a 8%, transparent);

  &__glow {
    position: absolute;
    top: -220px;
    right: -120px;
    width: 440px;
    height: 440px;
    border-radius: 50%;
    background: radial-gradient(circle, color-mix(in srgb, $nk-color-primary-500 32%, transparent), transparent 66%);
    pointer-events: none;
  }

  &__content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 14px;
    max-width: 760px;
  }

  &__visual {
    position: absolute;
    top: 50%;
    right: clamp(24px, 5vw, 72px);
    width: clamp(150px, 16vw, 200px);
    transform: translateY(-50%) rotate(3deg);
    pointer-events: none;

    img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 28px;
      box-shadow:
        0 26px 60px color-mix(in srgb, $nk-color-accent 26%, transparent),
        0 8px 24px color-mix(in srgb, #0f172a 12%, transparent);
    }
  }

  @media (max-width: 1100px) {
    &__visual {
      display: none;
    }
  }

  &__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    align-self: flex-start;
    font-size: $nk-font-size-xs;
    font-weight: $nk-font-weight-semibold;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: $nk-color-primary-600;
  }

  &__dot {
    width: 7px;
    height: 7px;
    border-radius: $nk-radius-full;
    background: $nk-color-primary-500;
    box-shadow: 0 0 0 4px color-mix(in srgb, $nk-color-primary-500 18%, transparent);
  }

  h1 {
    margin: 0;
    font-size: clamp(28px, 4vw, 44px);
    line-height: 1.15;
    letter-spacing: -0.03em;
    font-weight: 700;
    color: $nk-color-neutral-900;
  }

  p {
    margin: 0;
    max-width: 660px;
    font-size: $nk-font-size-base;
    line-height: 1.75;
    color: $nk-color-neutral-600;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 4px;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin-top: 16px;
    padding-top: 20px;
    border-top: 1px solid color-mix(in srgb, $nk-color-neutral-300 45%, transparent);
  }

  &__stat {
    display: flex;
    flex-direction: column;
    gap: 2px;

    strong {
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: $nk-color-neutral-900;
      font-variant-numeric: tabular-nums;
    }

    span {
      font-size: $nk-font-size-xs;
      color: $nk-color-neutral-500;
    }
  }

  @media (max-width: 640px) {
    padding: 24px 20px;
    border-radius: 18px;

    &__stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}

.app-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 24px;
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
}

.app-nav {
  position: sticky;
  top: 76px;
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 100px);
  overflow: hidden;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-200 85%, transparent);
  border-radius: 16px;
  background: color-mix(in srgb, $nk-color-neutral-0 88%, transparent);
  backdrop-filter: blur($nk-blur-lg);
  -webkit-backdrop-filter: blur($nk-blur-lg);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 13px 14px 9px;
    flex-shrink: 0;
  }

  &__title {
    font-size: $nk-font-size-xs;
    font-weight: $nk-font-weight-semibold;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: $nk-color-neutral-500;
  }

  &__count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    height: 20px;
    padding: 0 6px;
    border-radius: $nk-radius-full;
    background: color-mix(in srgb, $nk-color-primary-500 12%, transparent);
    color: $nk-color-primary-600;
    font-size: 10px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  &__scroll {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 8px 12px;
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, $nk-color-neutral-400 45%, transparent) transparent;

    &::-webkit-scrollbar { width: 5px; }
    &::-webkit-scrollbar-thumb {
      background: color-mix(in srgb, $nk-color-neutral-400 45%, transparent);
      border-radius: $nk-radius-full;
    }
  }

  &__group + &__group {
    margin-top: 8px;
  }

  &__group-title {
    padding: 7px 8px 3px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: $nk-color-neutral-400;
  }

  &__link {
    display: block;
    padding: 6px 10px;
    border-radius: $nk-radius-md;
    color: $nk-color-neutral-600;
    font-size: $nk-font-size-sm;
    line-height: 1.45;
    text-decoration: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: background 0.16s ease, color 0.16s ease;

    &:hover {
      background: $nk-color-neutral-100;
      color: $nk-color-neutral-900;
    }

    &--active {
      background: color-mix(in srgb, $nk-color-primary-500 12%, transparent);
      color: $nk-color-primary-600;
      font-weight: $nk-font-weight-semibold;
      box-shadow: inset 2px 0 0 $nk-color-primary-500;
    }
  }

  @media (max-width: 1024px) {
    position: sticky;
    top: 56px;
    z-index: $nk-z-sticky - 1;
    flex-direction: row;
    align-items: center;
    max-height: none;
    overflow-x: auto;
    padding: 5px 8px;
    border-radius: 12px;
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }

    &__head {
      display: none;
    }

    &__scroll {
      display: flex;
      align-items: center;
      gap: 4px;
      overflow: visible;
      padding: 0;
    }

    &__group {
      display: flex;
      align-items: center;
      gap: 4px;

      & + & {
        margin-top: 0;
        padding-left: 8px;
        border-left: 1px solid color-mix(in srgb, $nk-color-neutral-300 60%, transparent);
        margin-left: 4px;
      }
    }

    &__group-title {
      display: none;
    }

    &__link {
      padding: 5px 10px;
      border-radius: $nk-radius-full;

      &--active {
        box-shadow: none;
      }
    }
  }
}

.app-main {
  min-width: 0;
}

.demo-section {
  scroll-margin-top: 86px;
  margin-bottom: 24px;
  padding: 24px;
  border: 1px solid color-mix(in srgb, $nk-color-neutral-200 90%, transparent);
  border-radius: 16px;
  background: $nk-color-neutral-0;
  box-shadow: 0 1px 2px color-mix(in srgb, #0f172a 4%, transparent);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: color-mix(in srgb, $nk-color-neutral-300 80%, transparent);
  }

  &--advanced {
    border-color: color-mix(in srgb, $nk-color-primary-500 24%, $nk-color-neutral-200);
    background: linear-gradient(180deg, color-mix(in srgb, $nk-color-primary-500 4%, $nk-color-neutral-0), $nk-color-neutral-0 180px);
  }

  &__lead {
    margin: -6px 0 18px;
    font-size: $nk-font-size-sm;
    line-height: 1.65;
    color: $nk-color-neutral-500;
  }

  @media (max-width: 1024px) {
    scroll-margin-top: 118px;
  }

  @media (max-width: 640px) {
    padding: 16px;
    border-radius: 14px;
    scroll-margin-top: 112px;
  }

  h2 {
    font-size: $nk-font-size-xl;
    margin-bottom: $nk-spacing-lg;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: $nk-spacing-sm;
    color: $nk-color-neutral-900;
  }
}

.demo-subtitle {
  margin: 0 0 14px;
  font-size: $nk-font-size-base;
  font-weight: $nk-font-weight-semibold;
  color: $nk-color-neutral-800;
}

.demo-stack-gap {
  height: 24px;
}

.command-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding: 18px 20px;
  border: 1px solid color-mix(in srgb, $nk-color-primary-500 20%, $nk-color-neutral-200);
  border-radius: 14px;
  background: linear-gradient(135deg, color-mix(in srgb, $nk-color-primary-500 8%, $nk-color-neutral-0), color-mix(in srgb, $nk-color-accent 6%, $nk-color-neutral-0));

  &__text {
    min-width: 0;

    strong {
      display: block;
      font-size: $nk-font-size-base;
      color: $nk-color-neutral-900;
    }

    p {
      margin: 4px 0 0;
      font-size: $nk-font-size-sm;
      line-height: 1.65;
      color: $nk-color-neutral-600;
    }
  }

  &__kbd {
    display: inline-flex;
    align-items: center;
    height: 20px;
    padding: 0 6px;
    border: 1px solid color-mix(in srgb, $nk-color-neutral-300 75%, transparent);
    border-radius: $nk-radius-sm;
    background: $nk-color-neutral-0;
    color: $nk-color-neutral-600;
    font-family: $nk-font-family-mono;
    font-size: 10px;
    line-height: 1;
  }
}

.layout-demo {
  display: grid;
  grid-template-columns: minmax(0, 240px) minmax(0, 1fr);
  gap: 16px;
  align-items: stretch;
  min-height: 360px;

  &__sidebar {
    display: flex;
    min-width: 0;

    .nk-sidebar {
      min-height: 360px;
    }
  }

  &__main {
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
  }

  &__canvas {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 16px;
    border: 1px dashed color-mix(in srgb, $nk-color-neutral-300 75%, transparent);
    border-radius: $nk-radius-xl;
    background:
      radial-gradient(120% 120% at 100% 0%, color-mix(in srgb, $nk-color-primary-500 7%, transparent), transparent 55%),
      color-mix(in srgb, $nk-color-neutral-50 65%, $nk-color-neutral-0);
  }

  &__canvas-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;

    strong {
      display: block;
      margin-top: 2px;
      font-size: $nk-font-size-base;
      color: $nk-color-neutral-900;
    }
  }

  &__eyebrow {
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  &__cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }

  &__skeleton-card {
    height: 72px;
    border-radius: $nk-radius-lg;
    border: 1px solid color-mix(in srgb, $nk-color-neutral-200 75%, transparent);
    background: linear-gradient(120deg, $nk-color-neutral-50 30%, $nk-color-neutral-100 50%, $nk-color-neutral-50 70%);
    background-size: 200% 100%;
  }

  &__hint {
    margin: auto 0 0;
    font-size: $nk-font-size-xs;
    color: $nk-color-neutral-500;
    line-height: 1.6;
  }

  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr);

    &__sidebar .nk-sidebar {
      min-height: auto;
    }

    &__cards {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}

.nk-sidebar--collapsed .sidebar-profile {
  justify-content: center;
}

.sidebar-profile {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;

  &__info {
    display: flex;
    flex-direction: column;
    min-width: 0;
    line-height: 1.3;
  }

  &__name {
    font-size: $nk-font-size-xs;
    font-weight: $nk-font-weight-semibold;
    color: $nk-color-neutral-800;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__role {
    font-size: 10px;
    color: $nk-color-neutral-400;
    white-space: nowrap;
  }
}

.demo-hint {
  font-size: $nk-font-size-sm;
  color: $nk-color-neutral-500;
}

.grid-box {
  background: color-mix(in srgb, $nk-color-primary-500 12%, $nk-color-neutral-0);
  color: $nk-color-primary-600;
  border: 1px solid color-mix(in srgb, $nk-color-primary-500 18%, transparent);
  text-align: center;
  padding: 14px;
  border-radius: 10px;
  font-weight: $nk-font-weight-medium;
  font-size: $nk-font-size-sm;
}

@media (max-width: 640px) {
  .app-topbar__inner {
    gap: 8px;
    height: 52px;
    padding: 0 12px;
  }

  .app-brand-text span {
    display: none;
  }

  .app-search-trigger {
    width: 34px;
    flex: 0 0 34px;
    height: 34px;
    padding: 0;
    justify-content: center;

    &__text,
    kbd {
      display: none;
    }
  }

  .app-nav {
    top: 52px;
  }

  .app-version {
    display: none;
  }
}
</style>
