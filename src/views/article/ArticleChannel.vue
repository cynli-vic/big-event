<script setup>
import { articleDelChannelService, articleGetChannelService } from '@/api/article'
import { ref } from 'vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelEdit from './components/ChannelEdit.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
const channelList = ref([])

const loading = ref(false)

const dialog = ref()

const getChannelList = async () => {
  loading.value = true
  const res = await articleGetChannelService()
  channelList.value = res.data
  loading.value = false
}
getChannelList()

const onEditChannel = (row, $index) => {
  dialog.value.open(row, $index)
}
const onDeleteChannel = async (row) => {
  await ElMessageBox.confirm('你确定要删除该分类吗', '温馨提示', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  await articleDelChannelService(row.id)
  ElMessage.success('删除成功')
  getChannelList()
}

const onAddChannel = () => {
  dialog.value.open({})
}

const onSuccess = () => {
  getChannelList()
}
</script>

<template>
  <page-containel title="文章分类">
    <template #extra><el-button type="primary" @click="onAddChannel">添加分类</el-button></template>
    <el-table v-loading="loading" :data="channelList" style="width: 100%">
      <el-table-column type="index" label="序号" width="100"></el-table-column>
      <el-table-column prop="cate_name" label="分类名称"></el-table-column>
      <el-table-column prop="cate_alias" label="分类别名"></el-table-column>
      <el-table-column label="操作" width="100">
        <!-- row 就是channelList 的一项 $index 下标 -->
        <template #default="{ row, $index }">
          <el-button @click="onEditChannel(row, $index)" type="primary" :icon="Edit" circle plain />
          <el-button
            @click="onDeleteChannel(row, $index)"
            type="danger"
            :icon="Delete"
            circle
            plain
          />
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="没有数据"></el-empty>
      </template>
    </el-table>
    <ChannelEdit ref="dialog" @success="onSuccess"></ChannelEdit>
  </page-containel>
</template>

<style scoped lang="scss"></style>
