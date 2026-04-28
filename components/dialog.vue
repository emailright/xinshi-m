<template>
	<view class="dialog" :class="{open:is_open}">
        <view style="text-align: right;">
            <u-button type="warning" size="mini" @click="close">关闭</u-button>
        </view>
		<view style="text-align: center;font-size: 36rpx;font-weight: bold;">{{notice.title}}</view>
        <view>
            <text>{{notice.content}}</text>
        </view>



	</view>
</template>

<script>
import Index from '../pages/index/index-model.js'
let index=new Index();    
export default {
    name:'dialog',
    data(){
        return {
            is_open:false,
            notice:{},
        }
    },
    created() {
        this.getNotice();
    },
    methods:{
        open(){
            if(!this.is_open){
                this.$emit('dialogOpen')
            }
            this.is_open=true;
        },
        close(){
            if(this.is_open){
                this.$emit('dialogClose')
            }
            this.is_open=false;
        },
        //获取通知列表
        getNotice() {
        	index.getPublicMember({published:1},'xinshi/notice/list','get',res=>{
        		if(res.data.code == 200){
                    if(res.data.rows.length>0){
                        this.notice=res.data.rows[0];
                        this.is_open=true;
                        uni.setStorageSync('notice', this.notice)
                    }else{
                        uni.removeStorageSync('notice');
                    }
                    
        		}
        	})
        },
    },
}
</script>
<style scoped>
    .dialog{
        position: absolute;
        top: 24rpx;
        left: 24rpx;
        right: 24rpx;
        /* bottom: 24rpx; */
        display: none;
        background-color: #FFFFFF;
        box-shadow: 0 0 10rpx rgba(0,0,0,0.5);
        z-index: 500;
        line-height: 2;
        padding: 20rpx;
    }
    .open{
        display: block;
    }
</style>