<template>
	<view class="content">
		<view class="kd-tab">
			<view class="kdtab-list">
				<view v-for="(titem,tindex) in tablist" :key="tindex" 
				:class="{'actives':actindex == tindex}" @click="tabfun(titem,tindex)">{{titem.name}}</view>
			</view>
		</view>
		<view class="v-main">
			<block v-if="lists.length>0">
			<view class="v-sen" v-for="(item,index) in lists" :key="index">
				<view class="v-date" @click="slfun(item)">
					{{item.expressStationName}}(驿站)
					<label><text>{{item.userName}}</text></label>
				    <view class="v-kms" ><image src="../../static/ico/jtbt.png" mode="widthFix"></image></view>
				</view>
				<view class="v-info">提问时间：{{item.createTime}}</view>
				<view class="v-info">物流公司：{{item.logisticsName||''}}</view>
                <!-- <view class="v-info">{{item.question}}</view> -->
				<view class="v-t1">
					运单号：{{item.waybillNo||''}}
					<view class="v-post">
						<view class="ps-v" @click="slfun(item)" v-if="user.userType==1">
							<label><image src="../../static/ico/fankui.png"></image></label>
							<text>{{!item.answer||item.answer==''?'回复':'查看'}}</text>
						</view>
						<view class="ps-v" v-if="user.userType==0">
							<!-- <label><image src="../../static/ico/fankui.png"></image></label>
							<text>回复</text> -->
						</view>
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
			page:1,
			user:{},
			tablist:[
				 {name:'未答复问题',status:0},
				 {name:'已答复问题',status:1}
			],
			actindex:0
		}
	},
	onLoad() {
		that=this;
		if(uni.getStorageSync('user')){
			this.user=uni.getStorageSync('user');
		}
		this.getList(0);
	},
	methods:{
		tabfun(item,index) {
			this.actindex = index;
			this.getList(item.status);
		},
		getList(status=0) {
			let user=uni.getStorageSync('user');
			let param={
				"userId":user.userId,
				"status":status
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
	},
	onShow() {
		if(uni.getStorageSync('user')){
			this.user=uni.getStorageSync('user');
		}
	}
}
</script>

<style>
@import url("../css/common.css");
@import url("../css/booklist.css");
</style>
