<template>
	<view class="content">
		<view class="v-top main-padding">
			<view class="v-tp">
				<image src="../../static/tabbar/ck.png" mode="widthFix"></image>
				<input type="text" placeholder="请输入姓名/手机号/公司名称" />
			</view>
		</view>
		
		<view class="main-padding v-main">
			<block v-if="addlist.length>0">
				<view class="rd-cen" v-for="(item,index) in addlist" :key="index">
					<view class="cen-right">
						<view class="cr-text1 main-padding" @click="checkindexadd(item)">{{item.realName}}
						    <text style="padding-left:10rpx;">{{item.phone}}</text>
							<!-- <image src="../../static/ico/sl.png" mode="widthFix" class="tpmag" v-if="ckfla == true"></image> -->
						</view>
						<view class="cr-text2 main-padding" @click="checkindexadd(item)">{{item.address}}</view>
						<view class="cr-text3 main-padding">
							<view class="cr-img len1">
								<label v-if="item.type == 1"><image src="../../static/ico/slred.png" mode="widthFix"></image></label>
								<label v-if="item.type == 0"><image src="../../static/ico/sl.png" mode="widthFix"></image></label>
								<text style="padding-left: 40rpx;line-height: 80rpx;">默认寄件地址</text>
							</view>
							<view class="cc-rr">
								<view class="cr-img2 len2" @click="edit(item)">
									<label><image src="../../static/ico/edit.png" mode="widthFix" style="width: 60rpx;"></image></label>
									<text style="padding-left: 40rpx;">编辑</text>
								</view>
								<view class="cr-img2 len2" @click="del(item)">
									<label style="padding-top: 23rpx;"><image src="../../static/ico/del.png" mode="widthFix" style="width: 37rpx;"></image></label>
									<text>删除</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</block>	
			<block v-if="!addlist || addlist.length == 0">
				<view class="rd-cen">
					暂无地址数据
				</view>
			</block>
		</view>
		<view style="height: 200rpx;"></view>
		<!-- 底部 -->
		<view class="footer">
			<!-- <view class="main-padding footer-text1">
				<text>需要清理长时间未使用的地址吗？</text>
				<label>一键清理</label>
			</view> -->
			<view class="main-padding footer-btn">
				<view class="v-tb1" @click="back">返回</view>
				<view class="v-tb2" @click="addnew">新增地址</view>
			</view>
		</view>
	</view>
</template>

<script>
import Index from './index-model.js'
let index=new Index();
let that=null;	
export default {
	data() {
		return {
			type:'',
			addlist:[],//地址列表
			ckfla:false,//是否显示图标 
		}
	},
	onLoad(opt) {
		that = this;
		that.type=opt.type;  //1 会员中心  2 首页寄件人  3 首页收件人
		if(index.isLoginShow() == false){
			index.clearLogin();
			index.switch_tab('../user/user');
		}
		that.getList();
	},
	methods: {
		back() {
			index.switch_tab('../user/user');
		},
	  	edit(item) {
			console.log(item,'===add===')
			let url="./addnew?id="+item.id+"&type=edit";
			index.navigate_to(url);
		},
		addnew() {
			let url="./addnew?type=add";
			index.navigate_to(url);
		},
		//查询地址列表
		getList() {
			let user=uni.getStorageSync('user');
			index.getPublicUserMember({"userId":user.userId},'xinshi/address/list','get',res=>{
				console.log(res,'=====add====')
				if(res.data.code == 200){
					this.addlist=res.data.rows;
				}
				if(res.data.code == 401){
					index.clearLogin();//清除登录信息
					setTimeout(function(){
						index.switch_tab('../user/user');
					},200)
				}
			})
		},
		//删除地址
		del(item) {
			let params={
				title:'温馨提醒',
				content:'确定要删除这条地址么？'
			}
			index.show_modal(params,res=>{
				if(res.confirm == true){
					let url="xinshi/address/"+item.id;
					index.getPublicUserMember({},url,'delete',res=>{
						if(res.data.code == 200){
							index.show_tips('删除成功！');
							setTimeout(function(){
								that.getList();
							},200)
						}else{
							index.show_tips(res.data.res);
							return false;
						}
					})
				}
			})
		},
		//首页选择地址
		checkindexadd(item) {
			console.log(item,'====list====')
			if(this.type == 2){
				this.ckfla=true;
				let jdata={
					senderId:item.userId,
					senderName:item.realName,
					senderPhone:item.phone,
					senderCollegeAreaId:item.collegeAreaId,
					senderAddress:item.address,
					senderExpressStationId:item.expressStationId
				}
				uni.setStorageSync('j',jdata);
				setTimeout(function(){
					index.navigate_back(1);
				},200)
			}
			if(this.type == 3){
				this.ckfla=true;
				let jdata={
					receiverId:item.userId,
					receiverName:item.realName,
					receiverPhone:item.phone,
					receiverCollegeAreaId:item.collegeAreaId,
					receiverAddress:item.address,
					receiverExpressStationId:item.expressStationId
				}
				uni.setStorageSync('s',jdata);
				setTimeout(function(){
					index.navigate_back(1);
				},200)
			}
		}
	}
}
</script>

<style>
@import url("../css/common.css");
@import url("../css/addlist.css");
</style>
