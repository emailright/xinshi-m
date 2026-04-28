<template>
	<view class="content" style="position: relative;">
        <dialogsun ref="dialogsun"></dialogsun>
		<view class="v-head">
			<view class="head-r"></view>
			<view class="head-b">
				<view class="fb-va">
					<view class="va-sb">
						<view class="bds"></view>
						<view class="vsb-btn">
							<view class="btns-fm" @click="addcontroller">
								<label><image src="../../static/ico/kd02.png" mode="widthFix"></image></label>
								<text>地址薄</text>
							</view>
							<view class="btns-fm" @click="kuaidiList">
								<label><image src="../../static/ico/kd01.png"></image></label>
								<text>信使查件</text>
							</view>
                            <view class="btns-fm" @click="openNotice">
                            	<label><image src="../../static/ico/notice.png"></image></label>
                            	<text>重要通知</text>
                            </view>
						</view>
					</view>
				</view>
			</view>
			<view class="v-face" v-if="islogin==false" @click="login">
				<view class="face-teue">
					<image src="../../static/face.png"></image>
					<text>请登录</text>
				</view>
			</view>
			<view class="v-face" v-if="islogin==true">
				<view class="face-teue" @click="toNick">
					<image :src="avatarFull"></image>
          <view><text>{{userItem.nickName}}</text></view>
				</view>
			</view>
		</view>
		<!-- 菜单列表 -->
        <view class="v-pan" v-if="userItem && userItem.userType==0">
        	<view class="pan-nav">
        		<view class="nav-title">用户信息</view>
        		<view class="men-list">
        			<view style="padding: 0 20rpx;color: #8a8a8a;font-size: 26rpx;">
                        <view>用户账号: {{userItem.userName}}</view>
        			</view>
        		</view>
        	</view>
        </view>
		<view class="v-pan" v-if="userItem && userItem.userType==1">
			<view class="pan-nav">
				<view class="nav-title">快递员信息</view>
				<view class="men-list">
					<view style="padding: 0 20rpx;color: #8a8a8a;font-size: 26rpx;">
                        <view>快递员账号: {{userItem.userName}}</view>
                        
                        <view style="margin-top: 10rpx;">管辖的校区:</view>
                        <view v-for="(item,index) in userItem.collegeAreaIdsName" :key="index" style="text-indent: 2em;">{{item}}</view>
                         
						<view style="margin-top: 10rpx;">管辖的驿站:</view>
						<view v-for="(item,index) in userItem.expressStationIdsName" :key="index" style="text-indent: 2em;">{{item}}</view>
					</view>
				</view>
			</view>
		</view>
        
        <view class="v-pan">
        	<view class="pan-nav">
        		<view class="nav-title">常用</view>
        		<view class="men-list">
        			<view class="list-ds" @click="bookslist">
        				<image src="../../static/ico/fankui.png" mode="widthFix"></image>
        				<text>客服记录</text>
        			</view>
        			<view class="list-ds" @click="jikuaidi" v-if="userItem && userItem.userType==0">
        				<image src="../../static/ico/ruku.png" mode="widthFix"></image>
        				<text>信使寄件</text>
        			</view>
        			<view class="list-ds" @click="kuaidiList" v-if="userItem && userItem.userType==0">
        				<image src="../../static/ico/chuku.png" mode="widthFix"></image>
        				<text>信使查件</text>
        			</view>
        		</view>
        	</view>
        </view>
		<!-- 数据 -->
		<!-- <view class="v-pan" v-if="userItem && userItem.userType==1"> -->
		<view class="v-pan" v-if="userItem && userItem.userType==1">
			<view class="pan-nav">
				<view class="nav-title">
					当日数据
					<view class="v-time" @click="openDate">
						<label><image src="../../static/ico/times.png"></image></label>
						<text>选择日期</text>
                        <text>{{statisDate}}</text>
					</view>
				</view>
                
                <view style="padding-left: 20rpx;">本部校区</view>
				<view class="men-list" v-for="(aix,ain) in usercount" :key="ain">
					<view class="list-dst">
						<text>入库量</text>
						<text>{{aix.totalIn}} 件</text>
					</view>
					<view class="list-dst">
						<text>出库量</text>
						<text>{{aix.totalOut}} 件</text>
					</view>
					<view class="list-dst">
						<text>库存量</text>
						<text>{{aix.totalRemaining}} 件</text>
					</view>
					<view class="list-dst">
						<text>寄件量</text>
						<text>{{aix.totalSend}} 件</text>
					</view>
				</view>
                
                <view style="padding-left: 20rpx;">渭水校区</view>
                <view class="men-list" v-for="(aix,ain) in usercount2" :key="ain">
                	<view class="list-dst">
                		<text>入库量</text>
                		<text>{{aix.totalIn}} 件</text>
                	</view>
                	<view class="list-dst">
                		<text>出库量</text>
                		<text>{{aix.totalOut}} 件</text>
                	</view>
                	<view class="list-dst">
                		<text>库存量</text>
                		<text>{{aix.totalRemaining}} 件</text>
                	</view>
                	<view class="list-dst">
                		<text>寄件量</text>
                		<text>{{aix.totalSend}} 件</text>
                	</view>
                </view>
			</view>
		</view>
		<view class="v-pan" v-if="islogin == true">
			<view class="view-btn" @click="outlogin">退出登录</view>
		</view>
		<good-date-picker ref="goodDatePicker" @change="changeDate" :option="goodDatePickerOption"></good-date-picker>
	</view>
</template>

<script>
	import Index from '../index/index-model.js'
	import GoodDatePicker from '@/components/good-date-picker/good-date-picker.vue'
    import dialogsun from '../../components/dialog.vue'
	let index=new Index();
	let that=null;
	export default {
        name:'user',
        components:{
            dialogsun,
            GoodDatePicker
        },
		data() {
			return {
                statisDate:'',//统计日期
				islogin:false,
				userItem:{},
                //本部校区统计
				usercount:[
					{totalIn:0,totalOut:0,totalRemaining:0,totalSend:0}
				],
                
                //渭水校区统计
                usercount2:[
                	{totalIn:0,totalOut:0,totalRemaining:0,totalSend:0}
                ],
                
                //快递员数据
				goodDatePickerOption: {
					//弹窗模式单选配置项
					chooseOneDate: '', //根据实际业务需求设置的默认单选日期，可为空,默认今天
					initStartDate: '', //可选起始时间，可为空,默认今天
					initEndDate: '', //可选结束时间，可为空,默认4个月后
					isRange: false, //是否开启范围选择，默认false
					isModal:true,//是否弹窗模式，默认false
				},
                collegeAreaList:[], //校区列表
                expressStationList:[], //驿站列表
			}
		},
		computed:{
      avatarFull({userItem}){
        if(userItem.avatar && userItem.avatar.includes('http')){
          return userItem.avatar
        }else if(userItem.avatar && !userItem.avatar.includes('http')){
          return 'https://mm.zgxgrdq.com.cn/xinshi-api' + userItem.avatar
        }else{
          return 'https://mm.zgxgrdq.com.cn/xinshi-api/profile/upload/avatar.jpg'
        }
      },
    },
    methods: {
            toNick(){
              getApp().globalData.userItem=this.userItem
              let url="./nick";
              index.navigate_to("./userNick");
            },
            openNotice(){
                let notice=uni.getStorageSync('notice');
                if(notice){
                    this.$refs.dialogsun.open();
                }else{
                    uni.showToast({
                        icon:'none',
                        title:'没有通知'
                    })
                }
                
            },
            //获取所有校区
            getCollegeAreaList(){
                index.getPublicUserMember({},'xinshi/collegearea/list','get',res=>{
                    if(res.data.code == 200){
                        this.collegeAreaList=res.data.rows;
                        uni.setStorageSync('collegeAreaList',this.collegeAreaList)
                    }else if(res.data.code == 401){
                        index.clearLogin();//清除登录信息
                    }
                })
            }, 
            
            //获取所有驿站
            getExpressStationList(){
                index.getPublicUserMember({},'xinshi/station/list','get',res=>{
                    if(res.data.code == 200){
                        this.expressStationList=res.data.rows;
                        uni.setStorageSync('expressStationList',this.expressStationList)
                    }else if(res.data.code == 401){
                        index.clearLogin();//清除登录信息
                    }
                })
            }, 
            
            
			openDate() {
				//打开单选日期弹窗
				this.$refs.goodDatePicker.open();
			},
			changeDate(e) {
				//单选日期选择回调
				this.goodDatePickerOption.chooseOneDate = e.currentDate;
				this.getkdData(this.goodDatePickerOption.chooseOneDate);
			},
      login(){
        uni.login({
          provider:"kuaidi",
          success:(logres) =>{
            let udata={
            	"wxcode":logres.code
            };
            index.getPublicMember(udata,'xinshi/user/getOpenId','get',res=>{
              if(res.data.code == 200){
                let backUser=res.data.data;
                //4、登录操作
                index.getPublicMember({"username":backUser.userName},'xinshi/user/login','post',lgres=>{
                	if(lgres.data.code == 200){
                	    uni.setStorageSync('token',lgres.data.token);
                		let lgdata={
                			userId:backUser.userId,
                			//avatar:"https://thirdwx.qlogo.cn/mmopen/vi_32/Wuff3owQctRx7vQcs1n4LrJl5ltlSCNDHwmBicso79q1ZFPveHKuQqJgdJAzcxUrNbtfyrmvJ6cM9kCFlLqpK1w/132",
                			nickName:'佚名',
                      avatar:"https://mm.zgxgrdq.com.cn/xinshi-api/profile/upload/2024/avatar.jpg"
                		}
                    this.getCollegeAreaList();
                    this.getExpressStationList();
                                            
                		//5、更新用户资料
                		index.getPublicUserMember(lgdata,'xinshi/user','put',resUlt=>{
                			if(resUlt.data.code == 200){
                				// lgdata.userType=backUser.userType;
                				//6、获取用户信息，存入cookie中
                        let usurl="xinshi/user/"+backUser.userId;
                                                    
                				index.getPublicUserMember({},usurl,'get',gts=>{
                					if(gts.data.code == 200){
                						uni.setStorageSync('user',gts.data.data);
                						this.userItem=uni.getStorageSync('user');
                						this.islogin=true;
                            if('1'==backUser.userType){
                                this.getkdData();
                            }
                						index.show_tips('恭喜你登录成功！');
                            if(uni.getStorageSync('notice')){
                                this.$refs.dialogsun.open();
                            }
                					}else{
                						index.show_tips(gts.data.msg);
                						return false;
                					}
                				});	
                			}else{
                				index.show_tips(resUlt.data.msg);
                				return false;
                			}
                		})
                	}else{
                		index.show_tips(lgres.data.msg);
                		return false;
                	}
                });
              }
            })
            
          },
        })
      },
      

			addcontroller() {
				this.isshowlogon();
				let url="../index/addlist?type=1";//1会员中心跳过去的   2  寄件地址  3、收件地址
				index.navigate_to(url);
			},
			bookslist() {
				if(!uni.getStorageSync('user') && !uni.getStorageSync('token')){
					index.show_tips('请先点击登录');
					return false;
				}
				let utl="./booklist"
				index.navigate_to(utl);
			},
			//判断是否登录
			isshowlogon() {
				if(!uni.getStorageSync('user') && !uni.getStorageSync('token')){
					index.show_tips('请先点击登录');
					return false;
				}
			},

			kuaidiList() {
				if(!uni.getStorageSync('user') && !uni.getStorageSync('token')){
					index.show_tips('请先点击登录');
					return false;
				}
				index.switch_tab('../checkexpress/checkexpress');
			},
			//信使寄件
			jikuaidi() {
				if(!uni.getStorageSync('user') && !uni.getStorageSync('token')){
					index.show_tips('请先点击登录');
					return false;
				}
				index.switch_tab('../index/index');
			},
			//获取快递员的数据
			getkdData(time="") {
				let url="xinshi/expressman/"+this.userItem.userId;
				index.getPublicUserMember({},url,'get',rs=>{
					if(rs.data.code == 200){
                        this.userItem=rs.data.data;
                        //补充 管辖的校区 驿站名称
                        let collegeAreaIdsName=[];
                        this.userItem.collegeAreaIds.split(',').forEach(item=>{
                            let list1=uni.getStorageSync('collegeAreaList');
                            if(list1){
                                this.collegeAreaList=list1;
                            }
                            let obj=this.collegeAreaList.find(item2=>item2.id==item);
                            if(obj){
                                collegeAreaIdsName.push(obj.name)
                            }
                        });
                        this.userItem.collegeAreaIdsName=collegeAreaIdsName;
                        
                        let expressStationIdsName=[];
                        this.userItem.expressStationIds.split(',').forEach(item=>{
                            let list2=uni.getStorageSync('expressStationList');
                            if(list2){
                                this.expressStationList=list2;
                            }
                            let obj=this.expressStationList.find(item2=>item2.id==item);
                            if(obj){
                                expressStationIdsName.push(obj.name)
                            }
                        });
                        this.userItem.expressStationIdsName=expressStationIdsName;
                        uni.setStorageSync('user',this.userItem);
                        
                        //本部校区 统计
						let param={
							"date":time==""?index.getTimeDate():time,
							"collegeAreaId":1
						}
                        this.statisDate=param.date;
						index.getPublicUserMember(param,'xinshi/common/statis1','get',res=>{
							if(res.data.code == 200){
								this.usercount=res.data.data;
							}
						})
                        
                        //渭水校区统计
                        let param2={
                        	"date":time==""?index.getTimeDate():time,
                        	"collegeAreaId":2
                        }
                        index.getPublicUserMember(param2,'xinshi/common/statis1','get',res=>{
                        	if(res.data.code == 200){
                        		this.usercount2=res.data.data;
                        	}
                        })
					}
				})
			},
			checkdataTime() {
				
			},
			outlogin() {
				uni.removeStorageSync('user');
				uni.removeStorageSync('token');
				index.show_tips('退出登录成功');
				this.islogin=false;
				this.userItem={};
				setTimeout(()=>{
					 this.$forceUpdate();
					//index.switch_tab('../index/index')
				},200)
			}
		},
		onLoad() {
			if(uni.getStorageSync('user')){
				this.userItem=uni.getStorageSync('user');
				this.islogin=true;
                if(this.userItem.userType=='1'){
                    this.getkdData();
                }
			}
			//初始化日历时间
			let t=index.getTimeDate();
			this.goodDatePickerOption.initStartDate=t.split('-')[0]+'-'+t.split('-')[1]+'-'+'01';
            this.statisDate=this.goodDatePickerOption.initStartDate;
		},
		onShow() {
			if(uni.getStorageSync('user')){
				this.userItem=uni.getStorageSync('user');
				this.islogin=true;
        if(this.userItem.userType=='1'){
            this.getkdData();
        }
			}
		}
	}
</script>

<style>
@import url("../css/common.css");
@import url("../css/user.css");
</style>
