<template>
	<view class="content">
		<view class="v-main">
			<view class="main-v1">
				<view class="v-t1"><label>提问人：</label><text>{{info.userName}}</text></view>
				<view class="v-t1"><label>提问时间：</label><text>{{info.createTime}}</text></view>
				<view class="v-t1"><label>运单号：</label><text style="margin-right: 20rpx;">{{info.waybillNo||''}}</text><u-button type="warning" plain=""  size="mini" @click="copy(info.waybillNo)">复制</u-button></view>
                <view class="v-t1"><label>驿站名称：</label><text>{{info.expressStationName||''}}</text></view>
				<view class="v-t1"><label>物流公司：</label><text>{{info.logisticsName||''}}</text></view>
                <view class="v-t1"><label>问题类型：</label><text>{{info.questionTypeName||''}}</text></view>
                <view class="v-t1"><label>取件码：</label><text>{{info.code||''}}</text></view>
				<view class="v-t1"><label>问题内容：</label><text>{{info.question||''}}</text></view>
			</view>
			<view class="main-v1" v-if="info.answer">
				<view class="v-t1"><label>答复内容：</label></view>
				<view class="v-t1">{{info.answer||''}}</view>
				<view class="v-t1"><label>答复时间：</label><text>{{info.updateTime}}</text></view>
			</view>
			<view class="main-v1" v-if="!info.answer && user.userType == 1">
				<view class="v-t1"><label>答复：</label></view>
				<view class="v-t1"><textarea placeholder="请输入答复内容" v-model="textinfo"></textarea></view>
				<view class="v-t1">
					<view class="v-huifu" @click="submitdata">提交</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import Index from '../index/index-model.js'
let index=new Index();
let that=null;
export default {
	data() {
		return {
			info:{},
			id:'',
			user:{},
			textinfo:''
		}
	},
	onLoad(opt) {
		this.id=opt.id;
		if(uni.getStorageSync('user')){
			this.user=uni.getStorageSync('user');
		}
		this.getQusinfo(this.id);
	},
	methods:{
        copy(val){
            uni.setClipboardData({
            	data: val,
            	success: function () {
            		console.log(val,'success');
            	}
            });
        },
		getQusinfo(id) {
			let url="xinshi/question/"+id;
			index.getPublicUserMember({},url,'get',res=>{
				console.log(res,'=-=====')
				if(res.data.code == 200){
					this.info=res.data.data;
				}
			})
		},
		textget(e) {
			this.textinfo=e.detail.value;
			console.log(this.textinfo,'===333===')
		},
		submitdata() {
			let param={
				"id":this.info.id,
				"userId":this.info.userId,
				"userPhone":this.info.userPhone,
				"userName":this.info.userName,
				"question":this.info.question,
				"answer":this.textinfo,
				"waybillNo":this.info.waybillNo,
				"expressmanId":this.info.expressmanId,
				"logisticsId":this.info.logisticsId,
				"collegeAreaId":this.info.collegeAreaId,
				"expressStationId":this.info.expressStationId,
				"logisticsName":this.info.logisticsName,
				"collegeAreaName":this.info.collegeAreaName,
				"expressStationName":this.info.expressStationName
			}
			if(param.answer == ""){
				index.show_tips('回复内容不能为空');
				return false;
			}
			index.getPublicUserMember(param,'xinshi/question','put',res=>{
				if(res.data.code == 200){
					index.show_tips('回复成功');
					setTimeout(()=>{
						index.navigate_to('./booklist');
					},200)
				}
			})
		}
	}
}
</script>

<style>
@import url("../css/common.css");
@import url("../css/bookshow.css");
</style>
