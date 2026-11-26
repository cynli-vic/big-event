<script setup>
import { nextTick, ref } from 'vue'
import { QuillEditor } from '@vueup/vue-quill'
import ChannelSelect from './ChannelSelect.vue'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { articleAddService, articleGetDetailService, articleEditService } from '@/api/article.js'
import { ElMessage } from 'element-plus'
import { baseURL } from '@/utils/request.js'
// 控制抽屉显示隐藏
const visibledrawer = ref(false)
const form = ref()
const editRef = ref()
// 默认数据
const defaultForm = ref({
  title: '', // 标题
  cate_id: '', // 分类id
  cover_img: '', // 封面图片
  content: '', // 内容
  state: '', // 状态
})

// 数据
const formModel = ref({ ...defaultForm.value })

// 表单逻辑
const open = async (row) => {
  visibledrawer.value = true
  if (row.id) {
    // 如果是编辑状态 就需要 向后台请求数据 对应的详情数据 进行回显编辑
    // console.log('编辑')
    const res = await articleGetDetailService(row.id)
    // console.log(res)
    formModel.value = res.data

    // 图片需要单独处理回显
    imgUrl.value = baseURL + formModel.value.cover_img
    // 提交给后台 需要的数据格式是file对象格式
    // 需要将网络图片地址 => 转换成file对象 存储起来
    const pureFileName = formModel.value.cover_img.split('/').pop()
    const file = await urlToFile(imgUrl.value, pureFileName)
    formModel.value.cover_img = file
    console.log(file)
  } else {
    formModel.value = { ...defaultForm.value }
    // 图片 以及 富文本内容 需要手动重置
    imgUrl.value = ''
    nextTick(() => {
      if (editRef.value) {
        editRef.value.setHTML('')
      }
    })
  }
}
// /**
//  * 将网络图片 URL 转换为 File 对象
//  * @param {string} url 图片的网络地址
//  * @param {string} fileName 转换后的文件名（可选）
//  * @returns {Promise<File>}
//  */
const urlToFile = async (url, fileName = 'image.jpg') => {
  try {
    // 1. 发起网络请求获取图片数据（转换为 Blob）
    const response = await fetch(url)
    if (!response.ok) throw new Error('网络图片加载失败')

    const blob = await response.blob()

    // 2. 根据 URL 尝试提取正确的后缀名
    const ext = url.split('.').pop().split('?')[0] || 'jpg'
    const finalFileName = fileName.includes('.') ? fileName : `${fileName}.${ext}`

    // 3. 将 Blob 转换为 File 对象
    // File 构造函数：new File([数据], 文件名, { type: MIME类型 })
    const file = new File([blob], finalFileName, {
      type: blob.type || 'image/jpeg',
    })

    return file
  } catch (error) {
    console.error('URL转File失败:', error)
    return null
  }
}
const rules = []
// 图片逻辑
const imgUrl = ref()
// 图片上传
const onSelectFile = (upLoadFile) => {
  imgUrl.value = URL.createObjectURL(upLoadFile.raw) // 预览图片
  formModel.value.cover_img = upLoadFile.raw
}
// 提交
const emit = defineEmits(['success'])
const onPublish = async (state) => {
  // 将已发布或是草稿的状态放入formModel
  formModel.value.state = state

  // 当前接口，需要formData
  // 将普通对象 => 转换成 => formData
  const fd = new FormData()
  for (let key in formModel.value) {
    fd.append(key, formModel.value[key])
  }
  // 发请求
  if (formModel.value.id) {
    // 编辑操作
    // console.log('编辑操作')
    console.log(formModel.value)
    await articleEditService(fd)
    ElMessage.success('修改成功')
    visibledrawer.value = false
    emit('success', 'edit')
  } else {
    // 添加操作
    await articleAddService(fd)
    ElMessage.success('添加成功')
    visibledrawer.value = false

    emit('success', 'add')
  }
}

defineExpose({
  open,
})
</script>

<template>
  <!-- 抽屉区域 -->
  <el-drawer
    v-model="visibledrawer"
    :title="formModel.id ? '编辑文章' : '新增文章'"
    direction="rtl"
    size="50%"
  >
    <el-form ref="form" :rules="rules" :model="formModel" style="padding-left: 30px">
      <el-form-item label="文章标题">
        <el-input placeholder="请输入文章标题" v-model="formModel.title"></el-input>
      </el-form-item>
      <el-form-item label="文章分类">
        <ChannelSelect v-model="formModel.cate_id"></ChannelSelect>
      </el-form-item>
      <el-form-item label="文章封面">
        <!-- 此处需要关闭element-puls的自动上传 并且不需要配置 action 等参数
              只需要做前端本地预览即可 无需提前上传图片
              语法：URL.createObjectURL(...) 创建本地预览地址 预览
        -->
        <el-upload
          class="avatar-uploader"
          :show-file-list="false"
          :auto-upload="false"
          :on-change="onSelectFile"
        >
          <img v-if="imgUrl" :src="imgUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容">
        <div class="editor">
          <quill-editor
            v-model:content="formModel.content"
            content-type="html"
            theme="snow"
            ref="editRef"
          ></quill-editor>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onPublish('已发布')">发布</el-button>
        <el-button type="info" @click="onPublish('草稿')">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<style scoped lang="scss">
.avatar-uploader {
  /* 👇 修复了 :deep() */
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }

    /* 👇 修复了 1px dashed 和 var(--el-border-color) */
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }

    .el-upload:hover {
      border-color: var(--el-color-primary);
    }

    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}
.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 200px;
  }
}
</style>
