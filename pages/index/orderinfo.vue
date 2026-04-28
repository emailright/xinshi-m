<template>
	<view class="content">
		<view class="addmap">
			<view class="send-s1">
				<view class="send-s2">
					<view class="sd-tp1">
						运单号：{{orderinfo.waybillCode?orderinfo.waybillCode:'运单正在生成中...'}}
						<!-- <view class="ps-v">
							电子存根
							<label><image src="../../static/ico/jtbt.png" mode="widthFix"></image></label>
						</view> -->
					</view>
				<!-- 	<view class="send-type">
						<text>顺丰标快</text>
						<view class="xie"></view>
					</view> -->
					<!-- 运单详情 -->
					<view class="yd-nums">
						<view class="yd-left">
							<view class="lt-text1">
							   <label>{{orderinfo.senderCollegeAreaName}}</label>
							   <text>{{orderinfo.senderName}}</text>
							</view>
							<view class="lt-text2">
								{{orderinfo.statusname}}
								<image src="../../static/tabbar/danj.png" mode="widthFix"></image>
							</view>
							<view class="lt-text1">
								<label>{{orderinfo.receiverCollegeAreaName}}</label>
								<text>{{orderinfo.receiverName}}</text>
							</view>
						</view>
						<!-- <view class="yd-right">
							运单签收时间：12月02日 10:13 准时送达
						</view> -->
					</view>
				</view>
				
				<!-- 消息提醒部分 -->
				<view class="v-warns1" v-if="user && user.userType == 1">
					<view class="warns-lst">
						<label>寄件人姓名：</label>
						<text>{{orderinfo.senderName}}</text>
					</view>
					<view class="warns-lst">
						<label>寄件人电话：</label>
						<text>{{orderinfo.senderPhone}}</text>
					</view>
					<view class="warns-lst">
						<label>寄件人地址：</label>
						<text>{{orderinfo.senderAddress}}</text>
					</view>
					<view class="warns-lst">
						<label>寄件人校区：</label>
						<text>{{orderinfo.senderCollegeAreaName}}</text>
					</view>
					<view class="warns-lst">
						<label>收件人姓名：</label>
						<text>{{orderinfo.receiverName}}</text>
					</view>
					<view class="warns-lst">
						<label>收件人电话：</label>
						<text>{{orderinfo.receiverPhone}}</text>
					</view>
					<view class="warns-lst">
						<label>收件人地址：</label>
						<text>{{orderinfo.receiverAddress}}</text>
					</view>
					<view class="warns-lst">
						<label>收件人校区：</label>
						<text>{{orderinfo.receiverCollegeAreaName}}</text>
					</view>
				</view>
				
				<!-- 消息提醒部分 -->
				<view class="v-warns">
					<label><image src="../../static/ico/warns.png" mode="widthFix"></image></label>
					<text>场地每日早晚两次无死角消毒，快递员每日体温监测正常。</text>
				</view>
			</view>
		    
			
		</view>
		
		<!-- 地图底部导航 -->
		<view class="v-nav">
			
			<!-- 物流部分 -->
			<view class="wuliu" v-if="tracesData.length>0">
				<!-- <view class="logistics-title">物流跟踪</view> -->
				<block v-for="(item, index) in tracesData" :key="index">
				  <trackNode :is-first="index===tracesData.length-1" :is-newest="index===0" :is-main-node="item.isMainNode" :node-data="item"></trackNode>
				</block>
			</view>
		</view>
	</view>
</template>
<script>
import trackNode from '@/components/etherealwheat-track/trackNode.vue'
import Index from './index-model.js'
let index=new Index();
let that=null;
export default {
	components:{
		trackNode
	},
	data() {
		return {
		  id:'',
		  latitude: 23.099994,
		  longitude: 113.324520,
		  orderinfo:{},
		  user:{},
		  covers: [{
			  latitude: 39.909,
			  longitude: 116.39742
		  }, {
			  latitude: 39.90,
			  longitude: 116.39
		  }],
		   tracesData: [
		          // {
		          //   acceptStation: '包裹已被吴亦发同学签收', // 节点描述
		          //   createTime: '2019-10-24 15: 27: 16',
		          //   status: 'COMPLETE', // 节点状态
		          //   phone: '', // 电话
		          //   statusName: '已签收', // 节点标题
		          //   isMainNode: true // 是否主节点，主节点前方展示icon
		          // },
		          // {
		          //   acceptStation: '由派送员蔡小坤同志配送，电话：',
		          //   createTime: '2019-10-24 15: 26: 41',
		          //   status: 'DELIVERING',
		          //   phone: '16677778888',
		          //   statusName: '运输中',
		          //   isMainNode: true
		          // },
		          // {
		          //   acceptStation: '已到XXX小区快递点',
		          //   createTime: '2019-10-24 15: 26: 41',
		          //   status: 'DELIVERING',
		          //   phone: '',
		          //   statusName: '运输中',
		          //   isMainNode: false
		          // }
		        ]
				
		}
		
	},
	onLoad(opt) {
		that=this;
		console.log(opt);
		this.id=opt.id;
		this.user=uni.getStorageSync('user');
		this.getOrderInfo(this.id);
		console.log(this.user,'====yy=====')
	},
	methods: {
		//获取订单详情
		getOrderInfo(id) {
			let url="xinshi/order/"+id;
			index.getPublicUserMember({},url,'get',res=>{
				console.log(res,'=====vvv====')
				if(res.data.code == 200){
					this.orderinfo=res.data.data;
					let durl="xinshi/record/list?orderId="+id;
					index.getPublicUserMember({},durl,'get',rc=>{
						// console.log(rc,'====rc===')
						if(rc.data.code == 200){
							let arr=rc.data.rows;
							arr.forEach(item =>{
								let ds={statusName:item.statusname,createTime:item.updateTime};
								this.tracesData.push(ds);
							})
							this.tracesData.reverse();//倒序
							// console.log(this.tracesData,'=====tttt====')
						}
					})
				}
				if(res.data.code == 401){
					index.clearLogin();//清除登录信息
					setTimeout(function(){
						index.switch_tab('../user/user');
					},200)
				}
			})
		},
	}
}
</script>

<style>
@import url("../css/common.css");
@import url("../css/orderinfo.css");
</style>
