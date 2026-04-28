<template>
	<view class="content">
		<view class="v-add" v-if="puser.userType == 0">
			<view class="add-info">
				<view class="in-f">
					<label class="bl">寄</label>
				</view>
				<view class="b-boreer st">
					<view class="info-v" v-if="jperson.senderName!='' && jperson.senderPhone!=''">
						<label class="v-name">{{jperson.senderName}}<text>{{jperson.senderPhone}}</text></label>
						<label class="v-text">{{jperson.senderAddress}}</label>
					</view>
					<view class="info-v" v-else>
						<label class="v-name">寄件人信息</label>
						<label class="v-text">请选择地址</label>
					</view>
					<view class="v-right" @click="navcheck"><label>地址簿</label></view>
				</view>
			</view>
			
			<view class="add-info" v-if="puser.userType == 0">
				<view class="in-f">
					<label class="rl">收</label>
				</view>
				<view class="b-boreer">
					<view class="info-v" v-if="sperson.receiverName!='' && sperson.receiverPhone!=''">
						<label class="v-name">{{sperson.receiverName}}<text>{{sperson.receiverPhone}}</text></label>
						<label class="v-text">{{sperson.receiverAddress}}</label>
					</view>
					<view class="info-v" v-else>
						<label class="v-name">收件人信息</label>
						<label class="v-text">请选择地址</label>
					</view>
					<view class="v-right" @click="sjfun"><label>地址簿</label></view>
				</view>
			</view>
		</view>
		<!-- 上门取件 -->
		<view class="v-kj main-padding" v-if="puser.userType == 0">
			 <view class="kj-cen">
				 <view class="tab">
					<view class="tab-sing">上门取件</view>
				 </view>
				 <view class="kj-infos" style="padding: 50rpx 0rpx;">
					<!-- <view class="kj-nearadd">
						 <label>唐延路11号和盛景中心一层158号<text>最近</text></label>
						 <view class="ft-add">
							 <image src="../../static/ico/near.png" mode="widthFix"></image>
							 <text>155m</text>
						 </view>
					 </view> -->
				<!-- 	 <view class="form-add">
						 <label>物品信息</label>
						 <view class="input">
							 <input type="text" placeholder="请认真填写"/>
						 </view>
					 </view> -->
					 <view class="form-add" style="padding: 0rpx 40rpx 20rpx 40rpx;">
						 <label>物品描述</label>
						 <view class="input">
							 <input type="text" v-model="goodsDesc" placeholder="请认真填写"/>
						 </view>
					 </view>
					 <view style="height: 60rpx;"></view>
					 <view class="btns">
						 <view class="btn-fn" @click="save">确定</view>
					 </view>
				 </view>
			 </view>
		</view>
		<!--快递员信息展示-->
		<view class="main-padding" v-if="puser.userType == 1">
			<view class="kduser">
				<view class="kd-face">
					<image :src="kduser.avatar" mode="widthFix"></image>
					<view class="kd-text">
						<label>昵称：{{kduser.nickName}}</label>
						<label>身份：{{kduser.userType==1?'快递员':'普通会员'}}</label>
					</view>
				</view>
			</view>
		</view>
		<view class="main-padding" v-if="puser.userType == 1">
			<view class="kduser">
				<view class="kd2-face" style="padding-bottom: 30rpx;">
					<view class="kd2-title">快递员信息</view>
					<view class="kd2-lst">
						管辖的校区：{{kduser.collegeAreaIdsName}}
					</view>
					<view class="kd2-lst">
						快递员账号：{{kduser.userName}}
					</view>
				</view>
			</view>
		</view>
		
		<view class="main-padding" v-if="puser.userType == 1">
			<view class="kduser">
				<view class="kd2-face" style="padding-bottom: 30rpx;">
					<view class="kd2-title">快捷操作</view>
				    <view class="kd2-img">
						<view class="kd2-ims" @click="kdnav">
							<label><image src="../../static/ico/kd01.png"></image></label>
							<text>信使查件</text>
						</view>
						<view class="kd2-ims" @click="questnav">
							<label><image src="../../static/ico/fankui.png"></image></label>
							<text>问题管理</text>
						</view>
						<view class="kd2-ims" @click="datanav">
							<label><image src="../../static/ico/ruku.png"></image></label>
							<text>数据管理</text>
						</view>
					</view>
				</view>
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
				tabs:[
					{name:'服务点自寄',type:1},
					{name:'上门取件',type:2}
				],
				actice:0,
				jperson:{
					senderId:'',//寄件人id
					senderName:'',//寄件人姓名
					senderPhone:'',//寄件人电话
					senderCollegeAreaId:'',//校区id
					senderAddress:'',//寄件人地址
					senderExpressStationId:''//驿站id
				}, //寄件人地址信息
				sperson:{
					receiverId:'',//收件人id
					receiverName:'',//收件人姓名
					receiverPhone:'',//收件人电话
					receiverCollegeAreaId:'',//收件人校区id
					receiverAddress:'',//收件人地址
					receiverExpressStationId:'' //收件人驿站id
				}, //收件人地址信息
				goodsDesc:'',//邮寄物品描述
				puser:{
					userType:0
				},//普通快递员
				kduser:{},//快递员信息
                collegeAreaList:[], //校区列表
			}
		},
		onLoad(params) {
            //获取校区列表
            this.getCollegeAreaList();
			this.getJidata();
			if(uni.getStorageSync('user')){
				this.puser=uni.getStorageSync('user');
				this.getkdUserinfo();
				console.log(this.puser,'===puser=====')
			}
		},
		onShow() {
            //获取校区列表
            this.getCollegeAreaList();
			this.getJidata();
			if(uni.getStorageSync('user')){
				this.puser=uni.getStorageSync('user');
				this.getkdUserinfo();
				console.log(this.puser,'===puser=====')
			}
		},
		methods: {
          //获取所有校区  
          getCollegeAreaList(){
              index.getPublicUserMember({},'xinshi/collegearea/list','get',res=>{
                  if(res.data.code == 200){
                      this.collegeAreaList=res.data.rows;
                  }
                  if(res.data.code == 401){
                      index.clearLogin();//清除登录信息
                      setTimeout(function(){
                          index.switch_tab('../user/user');
                      },200)
                  }
              })
          },  
            
			//获取快递员信息
		  getkdUserinfo() {
			  if(uni.getStorageSync('user')){
				  let url='xinshi/expressman/'+this.puser.userId
				  index.getPublicUserMember({},url,'get',res=>{
					  console.log(res,'===res====')
					  if(res.data.code == 200){
						  this.kduser=res.data.data;
                          //补充 管辖校区的名字
                          let collegeAreaIdsName=[];
                          this.kduser.collegeAreaIds.split(',').forEach(item=>{
                              this.collegeAreaList.forEach(item2=>{
                                  if(item==item2.id){
                                    collegeAreaIdsName.push(item2.name);
                                  }
                              })
                          });
                          this.kduser.collegeAreaIdsName=collegeAreaIdsName.join(',');
					  }
					  if(res.data.code == 401){
						  index.clearLogin();//清除登录信息
						  setTimeout(function(){
						  	index.switch_tab('../user/user');
						  },200);
					  }
				  })
			  }
		  },

		  kdnav() {
			  index.switch_tab('../checkexpress/checkexpress');
		  },
		  //查看数据
		  datanav() {
			  index.switch_tab('../user/user')
		  },
		  //跳转到问题列表
		  questnav() {
			  index.navigate_to('../user/booklist')
		  },
          tabfun(item,index) {
			  this.actice=index;
		  },
		  navcheck() {
			  if(!uni.getStorageSync('user') || !uni.getStorageSync('token')){
				  //index.show_tips('请先登录，再操作');
				  index.clearLogin();
				  return false;
			  }
			  index.navigate_to('./addlist?type=2');
		  },
		  sjfun() {
			  if(!uni.getStorageSync('user') || !uni.getStorageSync('token')){
				  //index.show_tips('请先登录，再操作');
				  index.clearLogin();
				  return false;
	         }
		  	 index.navigate_to('./addlist?type=3');		  
		  },
		  //获取寄件人地址信息
		  getJidata() {
			  if(uni.getStorageSync('j')){
				let e=uni.getStorageSync('j');
				this.jperson.senderId=e.senderId;
				this.jperson.senderName=e.senderName;
				this.jperson.senderPhone=e.senderPhone;
				this.jperson.senderCollegeAreaId=e.senderCollegeAreaId;
				this.jperson.senderAddress=e.senderAddress;
				this.jperson.senderExpressStationId=e.senderExpressStationId;
				// uni.removeStorageSync('j');
			  }else{
          //获取默认 寄件地址
          let user=uni.getStorageSync('user');
          index.getPublicUserMember({"userId":user.userId,"type":"1"},'xinshi/address/list','get',res=>{
          	if(res.data.code == 200 && res.data.rows.length>0){
              this.jperson.senderId=res.data.rows[0].userId
              this.jperson.senderName=res.data.rows[0].realName
              this.jperson.senderPhone=res.data.rows[0].phone
              this.jperson.senderCollegeAreaId=res.data.rows[0].collegeAreaId
              this.jperson.senderAddress=res.data.rows[0].address
              this.jperson.senderExpressStationId=res.data.rows[0].expressStationId
          	}
          })
        }
        
        
			  if(uni.getStorageSync('s')){
				let e=uni.getStorageSync('s');
				this.sperson.receiverId=e.receiverId;
				this.sperson.receiverName=e.receiverName;
				this.sperson.receiverPhone=e.receiverPhone;
				this.sperson.receiverCollegeAreaId=e.receiverCollegeAreaId;
				this.sperson.receiverAddress=e.receiverAddress;
				this.sperson.receiverExpressStationId=e.receiverExpressStationId;
				uni.removeStorageSync('s');
			  }
		  },
		  //寄件提交数据
		 save() {
			 if(!uni.getStorageSync('user')){
				  index.show_tips('请先登录，再操作');
				  return false;
			 }
			 let arr={...this.jperson,...this.sperson};
			 arr.goodsDesc=this.goodsDesc;
			 // if(arr.senderId == arr.receiverId){
				//  index.show_tips('寄件地址和收件地址不能重复');
				//  return false;
			 // }
			 if(arr.senderId=="" || arr.receiverId==""){
				 index.show_tips('请选择寄件或者收件地址');
				 return false;
			 }
			 index.getPublicUserMember(arr,'xinshi/order','post',res=>{
				 if(res.data.code == 200){
					 index.show_tips('恭喜你，提交成功');
					 this.cleardata();
					 setTimeout(() => {
					 	//this.$forceUpdate();//强制刷新
						index.switch_tab('../checkexpress/checkexpress');
					 }, 200)
				 }else{
					 index.show_tips(res.data.msg);
					  return false;
				 }
			 })
		 },
		 //清空数据
		 cleardata() {
			 this.jperson.senderId='';
			 this.jperson.senderName='';
			 this.jperson.senderPhone='';
			 this.jperson.senderCollegeAreaId='';
			 this.jperson.senderAddress='';
			 this.jperson.senderExpressStationId='';
			 this.sperson.receiverId='';
			 this.sperson.receiverName='';
			 this.sperson.receiverPhone='';
			 this.sperson.receiverCollegeAreaId='';
			 this.sperson.receiverAddress='';
			 this.sperson.receiverExpressStationId='';
			 this.goodsDesc='';
		 }
		}
	}
</script>

<style>
@import url("../css/common.css");
@import url("../css/index-css.css");
</style>
