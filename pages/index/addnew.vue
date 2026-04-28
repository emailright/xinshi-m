<template>
	<view class="content">	
		<view class="title">联系人信息</view>
		<view class="v-form">
			<view class="form-input">
				<label>真实姓名</label>
				<view class="v-inp">
					<input type="text" v-model="addform.realName" placeholder="请填写姓名" />
				</view>
			</view>
			<view class="form-input">
				<label>手机</label>
				<view class="v-inp">
					<input type="text" v-model="addform.phone" placeholder="请填写手机号码" />
				</view>
			</view>
	
			<view class="form-input">
				<label>所在校区</label>
				<view class="v-inp" @click="xiaoquCheck">
					<text>{{xqname}}</text>
					<view class="fmimg"><image src="../../static/ico/dow.png"></image></view>
				</view>
			</view>
		<!-- 	<view class="form-input">
				<label>所在驿站</label>
				<view class="v-inp">
					<text>{{yzname}}</text>
					<view class="fmimg" @click="yizhanshow"><image src="../../static/ico/dow.png"></image></view>
				</view>
			</view> -->
			<view class="form-input">
				<label>详细地址</label>
				<view class="v-inp">
					<input type="text" v-model="addform.address" placeholder="例如 ***街 *** 号" />
				</view>
			</view>
			<view class="form-input" style="border-bottom: none;">
				<view class="ft-btns" style="padding-top: 20rpx;">
					<view class="btn-left" @click="checkMoren">
						<view class="smg"><image :src="addform.type==0?'../../static/ico/sl.png':'../../static/ico/slred.png'" mode="widthFix"></image></view>
						<text style="padding-left: 10rpx;">设为默认的寄件地址</text>
					</view>
					<!-- <view class="btn-right" style="padding-top: 20rpx;text-align: right;">清空当前信息</view> -->
				</view>
			</view>
		</view>
		
		<view class="footer">
			<view class="vtn-btn" @click="save">确定</view>
		</view>
		
		<pop ref="xiaoqu" :direction="direction" :is_close="true" :is_mask="true" :width="100">
			<view class="pop-suv">
				<view class="suv-title">请选择校区</view>
				<view class="suv-text" v-for="(item,index) in xiaoqu" :key="index" @click="xiaoqutachs(item)">
					{{item.name}}
				</view>
			</view>
		</pop>
		
		<pop ref="yizhan" :direction="direction" :is_close="true" :is_mask="true" :width="100">
			<view class="pop-suv">
				<view class="suv-title">请选择驿站</view>
				<view class="suv-text" v-for="(item,index) in yzlist" :key="index" @click="yizhantach(item)">
					{{item.name}}
				</view>
			</view>
		</pop>
	</view>
</template>

<script>
import Index from './index-model.js'
import pop from "@/components/ming-pop/ming-pop.vue"
import publicFun from "@/store/publicFun.js"
let index=new Index();
let that=null;
export default {
	components:{
		pop
	},
	data() {
		return {
			 direction:'below',
			 wlname:'请选择校区',
			 xiaoqu:[],
			 addform:{
				 realName:'',
				 phone:'',
				 address:'',
				 collegeAreaId:'',//校区id
				 // expressStationId:'',//驿站id
				 type:0,
				 userId:''
			 },
			 type:'',
			 xqname:'请选择校区',
			 yzlist:[],//驿站列表
			 yzname:'请选择驿站'
		}
	},
	onLoad(opt) {
		console.log(opt,'===opt===')
		this.type=opt.type;
	  	if(opt.type == 'edit'){
			this.getAddInfo(opt.id);
		}
		if(opt.type == 'add'){
			let user=uni.getStorageSync('user');
			console.log(user,'=====ffff=f====')
			this.addform.userId=user.userId;
		}
		this.getXq();
		this.getYizhan();
	},
	methods: {
		//获取地址详情
		getAddInfo(id) {
			let url="xinshi/address/"+id;
			index.getPublicUserMember({},url,'get',res=>{
				if(res.data.code == 200){
					let result=res.data.data;
					this.addform.address=result.address;
					this.addform.phone=result.phone;
					this.addform.realName=result.realName;
					this.addform.collegeAreaId=result.collegeAreaId;
					// this.addform.expressStationId=result.expressStationId;
					// this.yzname=result.expressStationName;
					this.xqname=result.collegeAreaName;
					this.addform.id=result.id;
					this.addform.type=result.type;
					this.addform.userId=result.userId;
				}
			});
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
		//获取驿站信息
		getYizhan() {
			index.getPublicUserMember({},'xinshi/station/list','get',res=>{
				console.log(res,'====yz====')
				if(res.data.code == 200){
					this.yzlist=res.data.rows;
				}
			})
		},
		//xiaoqu
		xiaoquCheck() {
			this.$refs.xiaoqu.show();
		},
		//选择校区
		xiaoqutachs(item) {
			this.xqname=item.name;
			this.addform.collegeAreaId=item.id;
			this.$refs.xiaoqu.close();
		},
		//显示驿站
		yizhanshow() {
			this.$refs.yizhan.show();
		},
		//选择驿站
		// yizhantach(item) {
		// 	this.yzname=item.name;
		// 	this.addform.expressStationId=item.id;
		// 	this.$refs.yizhan.close();
		// },
		//保存
		save() {
			console.log(this.addform,'===tijiao====')
			if(this.addform.realName == ''){
				index.show_tips('请填写姓名');
				return false;
			}
			if(this.addform.phone == ''){
				index.show_tips('请填写手机号');
				return false;
			}
            if(!publicFun.telfun(this.addform.phone)){
            	index.show_tips('手机号码填写错误');
            	return false;
            }
			if(this.addform.address == ''){
				index.show_tips('请填写地址');
				return false;
			}
			if(this.addform.collegeAreaId == ''){
				index.show_tips('请选择校区');
				return false;
			}
			let methed=this.type=='edit'?'put':'post';
			console.log(this.addform,'====save=====')
			index.getPublicUserMember(this.addform,'xinshi/address',methed,res=>{
				if(res.data.code == 200){
					index.show_tips(res.data.msg);
					setTimeout(function(){
						index.navigate_to('./addlist?type=1')
					},200)
				}else{
					index.show_tips(res.data.msg);
					return false;
				}
			})
		},
		checkMoren() {
			if(this.addform.type==0){
				this.addform.type=1;
			}else{
				this.addform.type=0;
			}
		}
	}
}
</script>

<style>
@import url("../css/common.css");
@import url("../css/addnew.css");
</style>
