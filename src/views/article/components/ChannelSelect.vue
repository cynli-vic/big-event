<script setup>
import { articleGetChannelService } from '@/api/article'
import { ref } from 'vue'

const channelList = ref([])
defineProps({
  modelValue: {
    type: [Number, String],
  },
})

const emit = defineEmits(['update:modelValue'])

const getChannelList = async () => {
  const res = await articleGetChannelService()
  channelList.value = res.data
}
getChannelList()
</script>

<template>
  <el-select :modelValue="modelValue" @update:modelValue="emit('update:modelValue', $event)">
    <!-- label给用户看 value 提交后台 -->
    <el-option
      v-for="channel in channelList"
      :label="channel.cate_name"
      :value="channel.id"
      :key="channel.id"
    ></el-option>
  </el-select>
</template>
