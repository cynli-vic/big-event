<script setup>
import { articleAddChannelService, articleEditChannelService } from '@/api/article'
import { ElMessage } from 'element-plus'
import { ref } from 'vue'

const dialogVisible = ref(false)
const form = ref()
const formModel = ref({
  cate_name: '',
  cate_alias: '',
})
// 组件对外暴露一个方法 open 基于 open 传来的参数 区分 添加还是编辑
// open({}) => 表单无需渲染，说明是添加
// open({ id, cate_name, ...}) => 表单需要旋绕，说明是编辑
// open调用后可以去打开弹层

const open = (row) => {
  formModel.value = { ...row } // 添加 => 重置了表单内容  编辑 => 存储了回显的数据
  dialogVisible.value = true
}

const rules = {
  cate_name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { pattern: /^\S{1,10}$/, message: '分类名必须是一到十位非空字符', trigger: 'blur' },
  ],
  cate_alias: [
    { required: true, message: '请输入分类别名', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9]{1,15}$/,
      message: '分类别名必须是一到十五位的字母或数字',
      trigger: 'blur',
    },
  ],
}

const emit = defineEmits(['success'])

const onSubmit = async () => {
  await form.value.validate()
  const isEdit = formModel.value.id
  if (isEdit) {
    await articleEditChannelService(formModel.value)
    ElMessage.success('编辑成功')
  } else {
    await articleAddChannelService(formModel.value)
    ElMessage.success('添加成功')
  }
  dialogVisible.value = false
  emit('success')
}

// 对外暴露方法
defineExpose({
  open,
})
</script>
<template>
  <el-dialog v-model="dialogVisible" width="500" :title="formModel.id ? '编辑分类' : '添加分类'">
    <el-form :model="formModel" style="padding-right: 30px" :rules="rules" ref="form">
      <el-form-item label="分类名称" label-width="100px" prop="cate_name">
        <el-input v-model="formModel.cate_name" placeholder="请输入分类名称"></el-input>
      </el-form-item>
      <el-form-item label="分类别名" label-width="100px" prop="cate_alias">
        <el-input v-model="formModel.cate_alias" placeholder="请输入分类别名"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="onSubmit"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
