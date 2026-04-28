<template>
	<view class="v-main">
		<view class="order-info">
			<view class="info-list">
				<label>订单编号：</label>
				<view class="list-rg">
					<!-- <input type="text" v-model="orderinfo.waybillCode"/> -->
					{{(orderinfo.waybillCode||orderinfo.waybillCode!="")?orderinfo.waybillCode:'生成中...'}}
				</view>
			</view>
			<view class="info-list">
				<label>寄件人姓名：</label>
				<view class="list-rg">
					<input type="text" v-model="orderinfo.senderName"/>
				</view>
			</view>
			<view class="info-list">
				<label>寄件人电话：</label>
				<view class="list-rg">
					<input type="text" v-model="orderinfo.senderPhone"/>
				</view>
			</view>
			<view class="info-list">
				<label>寄件人地址：</label>
				<view class="list-rg">
					<input type="text" v-model="orderinfo.senderAddress"/>
				</view>
			</view>
			<view class="info-list" @click="jijianxq(0)">
				<label>寄件人校区：</label>
				<view class="list-rg">
					<input type="text" v-model="orderinfo.senderCollegeAreaName"/>
				</view>
				<view class="fmimg"><image src="../../static/ico/jtbt.png"></image></view>
			</view>
			<view class="info-list">
				<label>收件人姓名：</label>
				<view class="list-rg">
					<input type="text" v-model="orderinfo.receiverName"/>
				</view>
			</view>
			<view class="info-list">
				<label>收件人电话：</label>
				<view class="list-rg">
					<input type="text" v-model="orderinfo.receiverPhone"/>
				</view>
			</view>
			<view class="info-list">
				<label>收件人地址：</label>
				<view class="list-rg">
					<input type="text" v-model="orderinfo.receiverAddress"/>
				</view>
			</view>
			<view class="info-list" @click="shoujianxq(1)">
				<label>收件人校区：</label>
				<view class="list-rg">
					<input type="text" v-model="orderinfo.receiverCollegeAreaName"/>
				</view>
				<view class="fmimg"><image src="../../static/ico/jtbt.png"></image></view>
			</view>
			<view class="submits">
				<view class="sub-fun" style="margin-bottom: 20rpx;background-color: #18B566;" @click="submitdata">修改保存</view>
        <view class="sub-fun" v-if="orderinfo.status==0" @click="del">删除订单</view>
			</view>
		</view>
		
		<pop ref="xiaoqu" :direction="direction" :is_close="true" :is_mask="true" :width="100">
			<view class="pop-suv">
				<view class="suv-title">请选择校区</view>
				<view class="suv-text" v-for="(item,index) in xiaoqu" :key="index" @click="xiaoqutachs(item)">
					{{item.name}}
				</view>
			</view>
		</pop>
	</view>
</template>

<script>
import Index from '../index/index-model.js'
import pop from "@/components/ming-pop/ming-pop.vue"
let index=new Index();
let that=null;
export default {
	components:{
		pop
	},
	data() {
		return {
			direction:'below',
			orderinfo:{
				"id":'',
				"waybillCode": "",
				"status": "",
				"senderId": null,
				"senderName": "",
				"senderPhone": "",
				"senderCollegeAreaId": '',
				"senderAddress": "",
				"receiverId": null,
				"receiverName": "",
				"receiverPhone": "",
				"receiverCollegeAreaId": '',
				"receiverAddress": "",
				"goodsDesc": "",
				"senderExpressStationId": '',
				"receiverExpressStationId": ''
			},
			xiaoqu:[],
			types:0
		}
	},
	methods:{
		getOrderInfo(id) {
	       let url="xinshi/order/"+id;
		   index.getPublicUserMember({},url,'get',res=>{
			   if(res.data.code == 200){
				   this.orderinfo=res.data.data;
			   }
			   console.log(res,'======vvvv======')
			   if(res.data.code == 401){
			   	index.clearLogin();//清除登录信息
			   	setTimeout(function(){
			   		index.switch_tab('../user/user');
			   	},200)
			   }
		   })	
		},
		//获取校区
		getXq() {
			index.getPublicUserMember({},'xinshi/collegearea/list','get',res=>{
				console.log(res,'===xq===')
				if(res.data.code == 200){
					this.xiaoqu=res.data.rows;
				}
				if(res.data.code == 401){
					index.clearLogin();//清除登录信息
					setTimeout(function(){
						index.switch_tab('../user/user');
					},200)
				}
			})
		},
		jijianxq(type) {
			this.types=type
			this.$refs.xiaoqu.show();
		},
		shoujianxq(type){
			this.types=type
			this.$refs.xiaoqu.show();
		},
		xiaoqutachs(item) {
			console.log(item,'===item====')
			if(this.types == 0){
				this.orderinfo.senderCollegeAreaId=item.id;
				this.orderinfo.senderCollegeAreaName=item.name;
			}
			if(this.types == 1){
				this.orderinfo.receiverCollegeAreaId=item.id;
				this.orderinfo.receiverCollegeAreaName=item.name;
			}
			this.$refs.xiaoqu.close();
		},
		//提交修改
		submitdata() {
			console.log(this.orderinfo,'====yyy===')
			if(this.orderinfo.receiverCollegeAreaId == this.orderinfo.senderCollegeAreaId){
				index.show_tips('校区寄件好收件重叠');
				return false;
			}
			index.getPublicUserMember(this.orderinfo,'xinshi/order','put',res=>{
				console.log(res,'====ccccccc====')
				if(res.data.code == 200){
					index.show_tips('保存成功');
					setTimeout(()=>{
						index.switch_tab('./checkexpress');
					},300)
				}else{
					index.show_tips(res.data.msg);
					return false;
				}
				
			})
		},
    //删除订单
    del(){
      index.getPublicUserMember({},'xinshi/order/'+this.orderinfo.id,'delete',res=>{
      	if(res.data.code == 200){
      		index.show_tips('删除成功');
          setTimeout(()=>{
          	index.switch_tab('./checkexpress');
          },300)
      	}else{
          index.show_tips('删除失败');
        }
      	
      })
    }
	},
	onLoad(opt) {
		console.log(opt,'======opt=====')
		that = this;
		that.getOrderInfo(opt.id);
		that.getXq();
	},
	onShow() {
		that.getXq();
	}
}	
</script>
<style>
@import url("../css/common.css");
@import url("../css/updateorder.css");
</style>
