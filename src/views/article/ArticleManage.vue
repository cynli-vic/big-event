<script setup>
import { ref } from 'vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelSelect from './components/ChannelSelect.vue'
import { articleGetListService, articleDelteService } from '@/api/article.js'
import { formatTime } from '@/utils/format.js'
import ArticleEdit from './components/ArticleEdit.vue'

const loading = ref()
// 文章列表
const articleList = ref([])
// 总条数
const total = ref(0)
// 定义请求参数对象
const params = ref({
  pagenum: 1, // 当前页
  pagesize: 5, // 当前生效的每页条数
  cate_id: '',
  state: '',
})

// 获取
const getArticleList = async () => {
  loading.value = true
  const res = await articleGetListService(params.value)
  articleList.value = res.data
  total.value = res.total
  loading.value = false
}
getArticleList()
const articleEditRef = ref()
// 编辑
const onEditArticle = (row) => {
  articleEditRef.value.open(row)
}

// 添加
const onAddArticle = () => {
  // visibledrawer.value = true
  articleEditRef.value.open([])
}

// 删除
const onDeleteArticle = async (row) => {
  // console.log(row)
  await articleDelteService(row.id)
  getArticleList()
}
// 搜索 => 按照最新的条件，重新检索，从第一页开始
const onSearch = () => {
  params.value.pagenum = 1 // 重置页码
  getArticleList()
}
// 重置
const onReset = () => {
  params.value = {
    pagenum: 1, // 当前页
    pagesize: 5, // 当前生效的每页条数
    cate_id: '',
    state: '',
  }
  getArticleList()
}
// 处理分页逻辑
const handleSizeChange = (size) => {
  // console.log('当前每页条数', size)
  // 只要每页条数变化 原本访问页意义不大 数据也以更改 大概率不在原来那一页
  // 重新从第一页渲染
  params.value.pagenum = 1
  params.value.pagesize = size
  getArticleList()
}

const handleCurrentChange = (page) => {
  // console.log('当前页码', page)
  // 基于最新的当前页渲染数据
  params.value.pagenum = page
  getArticleList()
}

const onSuccess = (type) => {
  if (type === 'add') {
    // 添加渲染到最后一面
    const lastPage = Math.ceil((total.value + 1) / params.value.pagesize)
    params.value.pagenum = lastPage // 更新成最大页码数 再渲染
  }
  // 编辑直接渲染当前页
  getArticleList()
}
</script>

<template>
  <page-containel title="文章管理">
    <template #extra>
      <el-button type="primary" @click="onAddArticle">添加文章</el-button>
    </template>
    <!-- 表单区域 -->
    <!-- inline 一行显示 -->
    <el-form inline>
      <el-form-item label="文章分类">
        <!-- vue2 v-model => :value & @input -->
        <!-- vue3 v-model => :modelValue & @update:modelValue -->
        <!-- vue3 v-model:modelValue => :modelValue & @update:modelValue -->
        <!-- vue3 v-model:cid => :cid & @update:cid -->
        <ChannelSelect v-model="params.cate_id" style="width: 200px"></ChannelSelect>
      </el-form-item>
      <el-form-item label="发布状态">
        <el-select v-model="params.state" style="width: 200px">
          <!-- 这里后台发布状态就是通过中文标记所以value 已发布/草稿 -->
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSearch">搜索</el-button>
        <el-button @click="onReset">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 表格区域 -->
    <el-table :data="articleList" v-loading="loading">
      <el-table-column label="文章标题" prop="title">
        <template #default="{ row }">
          <el-link type="primary" underline="never">{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="分类" prop="cate_name"></el-table-column>
      <el-table-column label="发表时间" prop="pub_date">
        <template #default="{ row }">
          {{ formatTime(row.pub_date) }}
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="state"></el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button
            circle
            plain
            type="primary"
            :icon="Edit"
            @click="onEditArticle(row)"
          ></el-button>
          <el-button
            circle
            plain
            type="danger"
            :icon="Delete"
            @click="onDeleteArticle(row)"
          ></el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="没有数据"></el-empty>
      </template>
    </el-table>
    <!-- 分页区域 -->
    <el-pagination
      v-model:current-page="params.pagenum"
      v-model:page-size="params.pagesize"
      :page-sizes="[2, 3, 5, 10]"
      :background="true"
      layout="jumper, total, sizes, prev, pager, next"
      :total="total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      style="margin-top: 20px; justify-content: flex-end"
    />
    <!-- 抽屉区域 -->
    <ArticleEdit ref="articleEditRef" @success="onSuccess(type)"></ArticleEdit>
  </page-containel>
</template>

<style scoped lang="scss"></style>
