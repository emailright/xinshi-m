<template>
	<view>
      <view style="background-color: #fff;padding: 60rpx;">
        <u-form :model="form">
          <u-form-item required label="昵称" prop="nickName">
            <u-input v-model="form.nickName" placeholder="请输入您的昵称" />
          </u-form-item>
          <u-form-item required label="头像" prop="avatar">
            <u-upload ref="uUpload" :action="action" max-count="1" :max-size="5 * 1024 * 1024" :show-progress="false"
              @on-success="onSuccessPhoto" @on-remove="onRemovePhoto"    
              :header="header" :file-list="fileList" 
              width="400" height="400" :multiple="false"  upload-text="照片">
            </u-upload>
          </u-form-item>
        </u-form>
        
        <view style="margin: 40rpx 20rpx;">
          <u-button @click="submit" shape="circle" type="success">提交</u-button>
        </view>
      </view>
	</view>
</template>

<script>
	import Index from '../index/index-model.js'
	let index=new Index();
	export default {
    name:'userNick',
		data() {
			return {
        // action: 'http://192.168.1.160:9006/xinshi/common/upload',
        action:'https://mm.zgxgrdq.com.cn/xinshi-api'+'/common/upload',
        header:{
          Authorization: 'Bearer ' + uni.getStorageSync('token')
        },
        fileList: [],
        form:{
          userId:'',
          nickName:'',
          avatar:'',
          userType:'',
        },
      }
		},
    
    onLoad() {
      let userItem=getApp().globalData.userItem;
      this.form.userId=userItem.userId
      this.form.nickName=userItem.nickName
      this.form.userType=userItem.userType
      
      if(userItem.avatar && userItem.avatar.includes('http')){
        this.form.avatar=userItem.avatar
      }else if(userItem.avatar && !userItem.avatar.includes('http')){
        this.form.avatar='https://mm.zgxgrdq.com.cn/xinshi-api' + userItem.avatar
      }
      this.fileList.push({url:this.form.avatar})
    },
		methods: {
      submit(){
        index.getPublicUserMember(this.form,'xinshi/user','put',res=>{
          if(res.data.code==200){
            let userItem=uni.getStorageSync('user');
            userItem.nickName=this.form.nickName
            userItem.avatar=this.form.avatar
            uni.setStorageSync('user', userItem)
            
            uni.showToast({
              title:'操作成功'
            })
            setTimeout(()=>{
              uni.navigateBack()
            },2000)
          }
        });
      },
      
      //上传照片成功
      onSuccessPhoto(data){
        this.form.avatar=data.fileName;
      },
      //删除图片后
      onRemovePhoto(index, lists, name){
        this.form.avatar='';
      },
    },
	}
</script>

<style lang="scss" scoped>

</style>
