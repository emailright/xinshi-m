<template>
	<view class="content">
		<view class="v-main">
			<block v-if="lists.length>0">
			<view class="v-sen" v-for="(item,index) in lists" :key="index">
				<view class="v-date">
					{{item.collegeAreaName||''}}
					<label><text>{{item.userName||''}}</text></label>
				    <view class="v-kms" @click="slfun(item)"><image src="../../static/ico/jtbt.png" mode="widthFix"></image></view>
				</view>
				<view class="v-info">发布时间：{{item.createTime}} <label style="padding-left: 20rpx;">所属快递：{{item.logisticsName}}</label></view>
				<view class="v-info">{{item.question||''}}</view>
				<view class="v-t1">
					单号：{{item.waybillNo||''}}
					<view class="v-post">
						<!-- <view class="ps-v" @click="slfun(item)">
							<label><image src="../../static/ico/gf.png"></image></label>
							<text>查看</text>
						</view> -->
						<view class="ps-v" @click="del(item)">
							<label><image src="../../static/ico/70del.png"></image></label>
							<text>删除</text>
						</view>
					</view>
				</view>
			</view>
			</block>
			<block v-if="lists.length == 0">
				<view class="v-sen">暂无消息</view>
			</block>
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
			lists:[],
			page:1
		}
	},
	onLoad() {
		that=this;
		this.getList();
	},
	methods:{
		getList() {
			let user=uni.getStorageSync('user');
			let param={
				"userId":user.userId
			}
			index.getPublicUserMember(param,'xinshi/question/list','get',res=>{
				if(res.data.code == 200){
					this.lists=res.data.rows;
				}
			})
		},
		//查看客户问题
		slfun(item) {
			let url="./bookshow?id="+item.id;
			index.navigate_to(url);
		},
		//删除问题
		del(item) {
			let params={
				title:'温馨提醒',
				content:'确定要删除么？'
			}
			let url="xinshi/question/"+item.id;
			index.show_modal(params,gs=>{
				if(gs.confirm == true){
					index.getPublicUserMember({},url,'delete',res=>{
						if(res.data.code == 200){
							index.show_tips('删除成功');
							setTimeout(function(){
								that.getList();
							},200)
						}
					})
				}
			})
			
		}
	}
}
</script>

<style>
@import url("../css/common.css");
@import url("../css/booklist.css");
</style>
