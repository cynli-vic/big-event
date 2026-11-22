import request from '@/utils/request'

// 获取文章分类
export const articleGetChannelService = () => request.get('/my/cate/list')

// 新增文章分类
export const articleAddChannelService = (data) => request.post('/my/cate/add', data)

// 编辑文章分类
export const articleEditChannelService = (data) => request.put('/my/cate/info', data)

// 删除文章分类
export const articleDelChannelService = (id) => request.delete('/my/cate/del', { params: { id } })
