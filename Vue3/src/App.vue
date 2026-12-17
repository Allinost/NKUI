<template>
  <div class="app">
    <header class="app-header">
      <div class="app-header__inner">
        <div>
          <h1>NKUI Vue3</h1>
          <p>版本 1.0.0-alpha · 共 54 个组件</p>
        </div>
        <button class="theme-toggle" @click="toggleTheme">
          <Icon :name="theme === 'dark' ? 'sun' : 'moon'" size="md" />
        </button>
      </div>
    </header>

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
      <h2>Avatar</h2>
      <Space wrap>
        <Avatar text="张" />
        <Avatar text="李" size="lg" />
        <Avatar icon="user" size="xl" />
        <Avatar variant="square" text="NK" />
      </Space>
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
      <h2>Dialog</h2>
      <Button @click="dlgOpen = true">Open Dialog</Button>
      <Dialog v-model:visible="dlgOpen" title="确认操作">
        <p>确定要执行此操作吗？</p>
      </Dialog>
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
      <h2>Toast & Message</h2>
      <Space wrap>
        <Button @click="showMsg('info')">Info</Button>
        <Button type="success" @click="showMsg('success')">Success</Button>
        <Button type="warning" @click="showMsg('warning')">Warning</Button>
        <Button type="danger" @click="showMsg('error')">Error</Button>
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
          :duration="120"
          :current-time="45"
        />
        <MusicPlayer
          src="/sample.wav"
          title="七里香"
          artist="周杰伦"
          size="md"
          :duration="180"
        />
        <MusicPlayer
          src="/sample.wav"
          title="夜曲"
          artist="周杰伦"
          size="lg"
          :duration="240"
        />
      </Space>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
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
  NKMessage,
} from './components'

import { addIcon } from './utils/icon-registry'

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
const drVisible = ref(false)
const drDir = ref<'left' | 'right' | 'top' | 'bottom'>('right')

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
</script>

<style lang="scss">
.app {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: $nk-spacing-3xl $nk-spacing-lg;
  transition: color 0.3s, background-color 0.3s;

  @media (min-width: 1920px) {
    max-width: 1760px;
  }

  @media (min-width: 2560px) {
    max-width: 2200px;
  }

  @media (max-width: 640px) {
    padding: $nk-spacing-xl $nk-spacing-md;
  }
}

.app-header {
  margin-bottom: $nk-spacing-2xl;

  &__inner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: $nk-spacing-md;
  }

  h1 { font-size: $nk-font-size-3xl; }
  p { color: $nk-color-neutral-500; margin-top: $nk-spacing-sm; }
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid $nk-color-neutral-200;
  border-radius: $nk-radius-full;
  background: $nk-color-neutral-0;
  cursor: pointer;
  color: $nk-color-neutral-700;
  transition: all $nk-duration-fast $nk-easing-ease;

  &:hover {
    background: $nk-color-neutral-100;
    color: $nk-color-neutral-900;
  }
}

.demo-section {
  margin-bottom: $nk-spacing-2xl;
  padding: $nk-spacing-xl;
  border: 1px solid $nk-color-neutral-200;
  border-radius: $nk-radius-md;
  background: $nk-color-neutral-0;
  transition: all 0.3s;

  @media (max-width: 640px) {
    padding: $nk-spacing-lg;
  }

  h2 {
    font-size: $nk-font-size-xl;
    margin-bottom: $nk-spacing-lg;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: $nk-spacing-sm;
  }
}

.demo-hint {
  font-size: $nk-font-size-sm;
  color: $nk-color-neutral-500;
}

.grid-box {
  background: $nk-color-primary-100;
  color: $nk-color-primary-600;
  text-align: center;
  padding: $nk-spacing-lg;
  border-radius: $nk-radius-sm;
  font-weight: $nk-font-weight-medium;
}
</style>
