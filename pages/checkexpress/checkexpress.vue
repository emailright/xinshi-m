<template>
	<view class="content">
		<!--普通用户开始-->
		<view class="v-top" v-if="usertype == 0">
			<view class="top-con">
				<view class="top-search">
					<image class="sc" src="../../static/tabbar/ck.png" mode="widthFix"></image>
					<input type="text" v-model="waybillCode" placeholder="请输入运单号" @input="inputsc"/>
					<image class="sm" src="../../static/ico/sm.png" mode="widthFix" @click="saoma"></image>
				</view>
				<view class="top-tab" v-if="usertype == 0">
					<view class="tab-view" v-for="(item,index) in tablist" :key="index" :class="{'active':active == index}"
					@click="tabtext(item,index)">{{item.name}}</view>
				</view>
			</view>
		</view>
		<!--普通用户结束-->
		
		<!--快递员tab开始-->
		<view class="v-top" v-if="usertype == 1">
			<view class="top-con">
				<view class="top-search">
					<image class="sc" src="../../static/tabbar/ck.png" mode="widthFix"></image>
					<input type="text" v-model="waybillCode" placeholder="请输入运单号" @input="inputsc"/>
					<image class="sm" src="../../static/ico/sm.png" mode="widthFix" @click="saoma"></image>
				</view>
				<view class="top-tab1" v-if="usertype == 1">
					<view class="tab-view" v-for="(item,index) in kdtablist" :key="index" :class="{'active':kdctive == index}"
					@click="kdtabtext(item,index)">{{item.name}}</view>
				</view>
			</view>
		</view>
		<!--快递员tab结束-->
		
		<!--普通会员显示信息开始-->
		<view class="main-padding v-main" v-if="usertype == 0">
			<!--order-start -->
			<view class="yun-dan" v-for="(item,index) in orderList" :key="index">
				<view class="yd-num main-padding">
					<label  @click="orderinfo(item)">运单号：{{item.waybillCode?item.waybillCode:'订单生成中...'}}</label>
				<!-- 	<view class="v-dels" @click="del(item)">
						<label><image src="../../static/ico/70del.png" mode="widthFix"></image></label>
						<text>删除</text>
					</view> -->
				</view>
				<view class="yd-add main-padding" @click="orderinfo(item)">
					<view class="yd-start">
						<label>{{item.senderCollegeAreaName}}</label>
						<text>{{item.senderName}}</text>
					</view>
					<view class="yd-img">
						<image src="../../static/ico/jt.png"></image>
						<text>{{item.statusname}}</text>
					</view>
					<view class="yd-start">
						<label>{{item.receiverCollegeAreaName}}</label>
						<text>{{item.receiverName}}</text>
					</view>
				</view>
				<view class="yd-time main-padding">
					邮寄时间：{{item.createTime}}
					<view class="sp-view" @click="updateorder(item)" v-if="item.status == 0">
						<label><image src="../../static/ico/edit.png"></image></label>
						<text>修改/删除</text>
					</view>
				</view>
			</view>
			<!--order-over -->
			<view style="height: 60rpx;"></view>
		</view>
		<!--普通会员显示信息结束-->
		<!--快递员快递列表查询开始-->
		<view class="main-padding v-main" v-if="usertype == 1">
			<!--1-->
			<view class="kd-box" v-for="(aitem,aindex) in kdorderlist" :key="aindex">
				<view class="kd-vx1">
					<label @click="orderinfo(aitem)">{{aitem.senderName}}(寄)</label>
					<text @click="orderinfo(aitem)">{{aitem.senderPhone}}</text>
					<view class="kd-vx1-right" v-if="aitem.status == 1" @click="connly(aitem)">
						<label >打印面单</label>
						<text>{{aitem.createTime?aitem.createTime:aitem.updateTime}}</text>
					</view>
					<view class="kd-vx1-right" v-if="aitem.status == 0" @click="updateorder(aitem)">
						<label >修改订单</label>
					</view>
				</view>
				<view class="kd-vx2" @click="orderinfo(aitem)">
					<text>{{aitem.receiverName}} {{aitem.receiverPhone}}(收)</text>
					<text>{{aitem.receiverAddress}}</text>
				</view>
				<view class="kd-vx4" @click="orderinfo(aitem)">
					<text>运单号：{{aitem.waybillCode?aitem.waybillCode:'生成中...'}}</text>
				</view>
				<view class="kd-vx3" v-if="aitem.status == 0 && kduser.collegeAreaIdsArray.includes(aitem.senderCollegeAreaId+'')">
					<view class="vx3-j" @click="kdSend(aitem)">揽收</view>
				</view>
				<view class="kd-vx3" v-if="aitem.status == 1 && kduser.collegeAreaIdsArray.includes(aitem.receiverCollegeAreaId+'')">
					<view class="vx3-j" @click="kdSend2(aitem)">入库</view>
				</view>
				<view class="kd-vx3" v-if="aitem.status == 2 && kduser.collegeAreaIdsArray.includes(aitem.receiverCollegeAreaId+'')">
					<view class="vx33-j" @click="kddiv(aitem)" v-if="aitem.smsStatus && aitem.smsStatus == 0">发送短信</view>
					<view class="vx3-j" @click="kdSend3(aitem)">出库</view>
				</view>
			</view>
			<!--1-->
		</view>
		<!--快递员快递列表查询结束-->
		
		<pop ref="xiaoqu" :direction="direction" :is_close="true" :is_mask="true" :width="80">
			<view class="pop-suv">
				<view class="suv-title">请填写信息</view>
				<view class="suv-text">
					<view class="pp-label">驿站电话</view>
					<view class="pp-ijput">
						<input type="text" v-model="sendxin.servicePhone" />
					</view>
				</view>
				<view class="suv-text">
					<view class="pp-label">驿站地址</view>
					<view class="pp-ijput">
						<input type="text" v-model="sendxin.serviceAddress" />
					</view>
				</view>
				<view class="suv-text" style="padding-top: 20rpx;"> 
					<view class="pp-send" @click="sendnewxin">发送短信</view>
				</view>
			</view>
		</pop>
		<!--选择蓝牙设备-->
		<pop ref="lanya" :direction="direction" :is_close="true" :is_mask="true" :width="80">
			<view class="pop-suv">
				<view class="suv-title">请选择蓝牙设备</view>
				<view class="ly-list act" v-for="(litem,lindex) in devices" :key="lindex" @click="checkconn(litem,lindex)">
					{{litem.name}}
				</view>
			</view>
		</pop>
	</view>
</template>

<script>
import Index from '../index/index-model.js'
import pop from "@/components/ming-pop/ming-pop.vue"
import PrintUtil from '@/components/utils/printutil.js'
import {logoStr} from './logoStr.js'
let index=new Index();
let that=null;
export default {
	components:{
		pop
	},
	data() {
		return {
			tablist:[
				{name:'我的订单',type:3}
				// {name:'我收的',type:2}
			],
			direction:'center',
			active:0,
			kdctive:0,
			orderList:[], //订单列表

			myorderj:[],//我邮寄的
			myorders:[],//
			user:{},//用户信息
			waybillCode:'',
			usertype:0,
			//快递员相关参数
			kdtablist:[
				{name:'已下单',type:0},
				{name:'已揽收',type:1},
				{name:'已到达',type:2},
				{name:'已签收',type:3}
			],
			kdorderlist:[],
			sendxin:{
				"orderId":'',
				"servicePhone":'',
				"serviceAddress":''
			},
			kduser:{},//快递员
			devices: [], //蓝牙信号列表
			currDev: null,
			connId: '',
			piaojuText:'',
			isSearching: false, //是否正在搜索中
			printlist:{},
			bct:0,
		}
	},
	
	onShow() {
		this.user=uni.getStorageSync('user');
		this.usertype=this.user.userType;
		if(this.user&&this.user.userType == 0){
			that.getList();
		}
		if(this.user&&this.user.userType == 1){
            this.kdctive=0;
			this.getKdUserInfo(this.user,0);
		}
    
    this.sendxin.servicePhone=uni.getStorageSync('servicePhone');
    this.sendxin.serviceAddress=uni.getStorageSync('serviceAddress');
	},
	methods: {
		updateorder(item) {
			console.log(item,'=====order======')
			let url="./updataorder?id="+item.id;
			//return false;
			index.navigate_to(url);
		},
		tabtext(item,index) {
			this.active=index;
			if(item.type == 3){
				this.orderList=this.myorderj;
			}
			if(item.type == 2){
				this.orderList=this.myorders;
			}
		},
		//快递员tab显示
		kdtabtext(item,index) {
			this.kdctive=index;
			this.getKdUserInfo(this.user,item.type);
		},
		orderinfo(item) {
			let url="../index/orderinfo?id="+item.id;
			index.navigate_to(url);	
		},
	
		//通过订单id获取订单列表  用于查询
		getInputlist(wid) {
			let user=uni.getStorageSync('user');
			let params={}
			if(this.user.userType == 0){
				params={
					"senderId":user.userId,
					"waybillCode":wid
				}
			}else if(this.user.userType == 1){
				params={
					"waybillCode":wid
				}
			}
			index.getPublicUserMember(params,'xinshi/order/list','get',res=>{
				if(res.data.code == 200){
                    res.data.rows.forEach(item=>{
                        if(!item.goodsDesc){
                            item.goodsDesc='';
                        }
                    })
					if(this.user.userType == 0){
						this.orderList=res.data.rows;
					}
					if(this.user.userType == 1){
						this.kdorderlist=res.data.rows;
					}
				}
				if(res.data.code == 401){
					index.clearLogin();//清除登录信息
					setTimeout(function(){
						index.switch_tab('../user/user');
					},200)
				}
			})
			
		},
		//输入框  输入查询订单
		inputsc(e) {
			this.waybillCode=e.detail.value;
			this.getInputlist(this.waybillCode);
		},
		//扫码
		saoma() {
			uni.scanCode({
				success: (res) => {
					let wid=res.result;
					this.getInputlist(wid);
				}
			});
		},
		//用户端的查询列表
		getList() {
			let user=uni.getStorageSync('user');
			let param={
				"senderId":user.userId,
			}
			this.orderList=[];
			index.getPublicUserMember(param,'xinshi/order/list','get',res=>{
				if(res.data.code == 200){
					this.orderList=res.data.rows;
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
		getKdUserInfo(user,type=0) {
			let url="xinshi/expressman/"+user.userId;
			index.getPublicUserMember({},url,'get',res=>{
				//console.log(res,'===kuaidiyuan ===')
				if(res.data.code == 200){
					this.kduser=res.data.data;
                    this.kduser.collegeAreaIdsArray=this.kduser.collegeAreaIds.split(',');
					let datas={
						// "params":{
						// 	"collegeAreaId":res.data.data.collegeAreaId
						// },
						"collegeAreaId":res.data.data.collegeAreaId,
						// "userId":res.data.data.userId,
						"status":type
					}
					this.kdorderlist=[];
					index.getPublicUserMember(datas,'xinshi/order/list','get',rs=>{
						console.log(rs,'====shujuuuu====')
						if(rs.data.code == 200){
							this.kdorderlist=rs.data.rows;
						}
					})
				}
			})
		},
		//快递员 寄件
		kdSend(item) {
			let param={
				"orderId":item.id,
				"status":"1"
			}
			index.getPublicUserMember(param,'xinshi/record','post',res=>{
				if(res.data.code == 200){
					index.show_tips('寄件成功');
					this.getKdUserInfo(this.user,0);
				}else{
					index.show_tips('操作失败');
					return false;
				}
			})
		},
		kdSend2(item) {
			let param={
				"orderId":item.id,
				"status":"2"
			}
			index.getPublicUserMember(param,'xinshi/record','post',res=>{
				if(res.data.code == 200){
					index.show_tips('操作成功');
					this.getKdUserInfo(this.user,1);
				}else{
					index.show_tips('操作失败');
					return false;
				}
			})
		},
		kdSend3(item) {
			let param={
				"orderId":item.id,
				"status":"3"
			}
			index.getPublicUserMember(param,'xinshi/record','post',res=>{
				if(res.data.code == 200){
					index.show_tips('操作成功');
					this.getKdUserInfo(this.user,2);
				}else{
					index.show_tips('操作失败');
					return false;
				}
			})
		},
		//发送短信
		kddiv(item) {
			this.sendxin.orderId=item.id;
			this.$refs.xiaoqu.show();
		},
		sendnewxin() {
			if(this.sendxin.orderId==''||this.sendxin.servicePhone==''||this.sendxin.serviceAddress==''){
				index.show_tips('请认真填写短信参数');
				return false;
			}
			index.getPublicUserMember(this.sendxin,'xinshi/order/sendSms','get',res=>{
				if(res.data.code == 200){
					index.show_tips('短信已发送');
          uni.setStorageSync('servicePhone',this.sendxin.servicePhone);
          uni.setStorageSync('serviceAddress',this.sendxin.serviceAddress);
					setTimeout(()=>{
						this.$refs.xiaoqu.close();
						this.getKdUserInfo(this.user,2);
					},200)
				}
			})
		},
		
		//删除
		del(item) {
			let params={
				title:'温馨提醒',
				content:'确定要删除这条订单记录么？'
			}
			let url="xinshi/order/"+item.id;
			index.show_modal(params,sh=>{
				if(sh.confirm == true){
					index.getPublicUserMember({},url,'delete',res=>{
						if(res.data.code == 200){
							index.show_tips('订单删除成功!');
							setTimeout(function(){
								that.getList();
							},200)
						}else{
							index.show_tips(res.data.msg);
							return false;
						}
					})
				}
			})
		},
		//连接蓝牙
		//蓝牙打印
		connly(item) {
			//console.log(item,'====iiiitttiii')
			if(this.devices.length == 0){
				index.show_tips('未发现蓝牙设备');
				return false;
			}
			this.printlist=item;
            console.log(JSON.stringify(item),'--sun--order--');
			this.$refs.lanya.show();
		},
		checkconn(item,index) {
            uni.showModal({
                title:'提示',
                content:'请确定是否打印面单?',
                success: (res) => {
                    if (res.confirm) {
                        this.bct=index;
                        this.$refs.lanya.close();
                        this.onconn(item);
                    }
                }
            })

		},
		//连接蓝牙
		onconn(item) {
			console.log("连接蓝牙---------------" + item.deviceId);
			let deviceId = item.deviceId;
			uni.createBLEConnection({
				deviceId: deviceId,
				complete(res) {
					if (res.errMsg == "createBLEConnection:ok") {
						console.log("连接蓝牙-[" + item.name + "]--成功")
						that.connId = deviceId;
						that.currDev = item
						//获取蓝牙设备的服务
						setTimeout(function() {
							that.getBLEServices(deviceId)
						}, 2000)
					} else {
						console.log(res,'--sun--ignore-')
                        setTimeout(function() {
                        	that.getBLEServices(deviceId)
                        }, 2000)
					}
					//连接成功 关闭搜索
					that.stopLanya()
				}
			})
		},
        
        getMyBLEDeviceServices(deviceId){
            return new Promise((resolve, reject)=>{
                var that = this;
                console.log("获取蓝牙设备所有服务(service),---------------")
                uni.getBLEDeviceServices({deviceId:deviceId}).then(res=>{
                    console.log(res[1].services,'---sun--获取services---');
                    resolve(res[1].services);
                });
            });
        },
        
        getMyBLEDeviceCharacteristics(deviceId, serviceId){
            return new Promise((resolve, reject)=>{
                uni.getBLEDeviceCharacteristics({deviceId: deviceId,serviceId: serviceId}).then(res=>{
                    console.log('--5678---');
                    console.log(res);
                    var re = res[1];
                    console.log('deviceId = [' + deviceId + ']  serviceId = [' + serviceId + ']')
                    for (var c = 0; c < re.characteristics.length; c++) {
                    	if (re.characteristics[c].properties.write == true) {
                    		let uuid = re.characteristics[c].uuid 
                    		for (var index in that.devices) { 
                    			if (that.devices[index].deviceId == deviceId) {
                    				that.devices[index].services.push({
                    					serviceId: serviceId,
                    					characteristicId: uuid
                    				})
                    				break
                    			}
                    		}
                    	}
                    }
                    resolve('');
                });
            });
        },
        
		async getBLEServices(_deviceId) {
            let services= await this.getMyBLEDeviceServices(_deviceId);
            console.log(services,'---sun--services');
            for(let i=0;i<services.length;i++){
                await this.getMyBLEDeviceCharacteristics(_deviceId, services[i].uuid);
            }
            //执行打印操作
            let deviceId2 = this.currDev.deviceId;
            let serviceId2 = this.currDev.services[0].serviceId;
            let characteristicId2 = this.currDev.services[0].characteristicId;
            
            let order=this.printlist;     
            let printUtil = new PrintUtil(1000, 1);//标签 高度  数量
            printUtil.setFontWidthAndHeight(1, 1);//字体宽高 放大倍数为 1

            printUtil.setEg(25, 107, 20, 120, logoStr);//25为像素宽度除以8 107位像素高度 
			printUtil.printlnText(4, 400, 170, order.waybillCode.substring(order.waybillCode.length-4)); //4为字体32px
			
            printUtil.printLine(10,245,550,245,1)//横线
            //打印横向条码和文字  x y  条码高度
			printUtil.printSweepCodeAndText(120, 300, 58, order.waybillCode);
            
            printUtil.printLine(10,400,550,400,1)//横线
			printUtil.printlnText(4, 20, 410, "收");//55为字体16px
            
            printUtil.setSp(5);
            printUtil.setBold(2);
            printUtil.printlnText(8, 90, 440, order.receiverCollegeAreaName);
			printUtil.printlnText(8, 90, 470, order.receiverName+"  "+order.receiverPhone);
			printUtil.printlnText(8, 90, 500, order.receiverAddress);
            printUtil.setBold(0);
            printUtil.setSp(0);
			//寄件地址
            
            printUtil.printLine(10,540,550,540,1)//横线
			printUtil.printlnText(4, 20, 580, "寄");
            
            printUtil.setSp(5);
            printUtil.setBold(2);
            printUtil.printlnText(8, 90, 620, order.senderCollegeAreaName);
			printUtil.printlnText(8, 90, 650, order.senderName+"  "+order.senderPhone);
			printUtil.printlnText(8, 90, 680, order.senderAddress);
            printUtil.setBold(0);
            printUtil.setSp(0);
			//备注
            printUtil.printLine(10,720,550,720,1)//横线
            printUtil.printlnText(8, 30, 800, "备注："+order.goodsDesc);

			//已验视
			//printUtil.printlnText(55, 480, 900, "已验视");
			//技术支持
			// printUtil.setAlign("center")
			// printUtil.printlnText(4, 0, 950, "本包裹由通达递提供智慧技术支持");
            // let aa= printUtil.getData();
			 // this.senBlData(deviceId2, serviceId2, characteristicId2,printUtil.getData());

            let buffer = printUtil.getData();
            const maxChunk = 20;
            const delay = 20;
            for (let c = 0; c < buffer.length; c++) {
              for (let i = 0, j = 0, length = buffer[c].byteLength; i < length; i += maxChunk, j++) {
                let subPackage = buffer[c].slice(i, i + maxChunk <= length ? (i + maxChunk) : length);
                // console.log(subPackage)
                setTimeout(this.sendData, delay,deviceId2, serviceId2,characteristicId2, subPackage);
              }
            }
		},
    
          sendData(deviceId, serviceId,characteristicId,buffer) {           
            uni.writeBLECharacteristicValue({
            	deviceId,
            	serviceId,
            	characteristicId,
            	value: buffer,
            	success(res) {
            	}
            })
          },
        
		//停止蓝牙搜索
		stopLanya() {
			uni.stopBluetoothDevicesDiscovery({
				success: (res) => {
					this.isSearching = false;
				},
				fail: (e) => {
					index.show_tips(e.errCode);
				}
			})
		},
		//监听找到新的蓝牙设备
		onDevice() {
			uni.onBluetoothDeviceFound(function(res){
                let devices=res.devices;
                for(var i=0;i<devices.length;i++){
                    if (devices[i].name ) {  //&& devices[i].name.indexOf('HM-A300')!=-1
                        that.devices.push({
                            name: devices[i].name,
                            deviceId: devices[i].deviceId,
                            services: []
                        })
                    }
                }
			})
		},
		senBlData(deviceId, serviceId, characteristicId,uint8Array) {
			console.log('************deviceId = [' + deviceId + ']  serviceId = [' + serviceId + '] characteristics=[' +characteristicId+ "]")
		    var uint8Buf = Array.from(uint8Array);
			function split_array(datas,size){
				var result = {};
				var j = 0
				for (var i = 0; i < datas.length; i += size) {
					result[j] = datas.slice(i, i + size)
					j++
				}
				console.log(result)
				return result
			}
			var sendloop = split_array(uint8Buf, 20);
			// console.log(sendloop.length)
			function realWriteData(sendloop, i) {
				var data = sendloop[i]
				if(typeof(data) == "undefined"){
					return
				}
				console.log("第【" + i + "】次写数据"+data);
				var buffer = new ArrayBuffer(data.length)
				var dataView = new DataView(buffer)
				for (var j = 0; j < data.length; j++) {
					dataView.setUint8(j, data[j]);
				}
				uni.writeBLECharacteristicValue({
					deviceId,
					serviceId,
					characteristicId,
					value: buffer,
					success(res) {
						realWriteData(sendloop, i + 1);
					}
				})
			}
		   var i = 0;
		   realWriteData(sendloop, i);
		},
		//打开蓝牙
		openBluetoothAdapter() {
			uni.openBluetoothAdapter({
				success(res) {
					console.log(res,'====打开蓝牙===')
					if(res.errno!=0){
						index.show_tips('请打开蓝牙');
						return false;
					}
					that.onDevice();//监听蓝牙信号
					//监听蓝牙适配器状态变化
					uni.getBluetoothAdapterState({
						success:function(res){
							console.log(res,'=======res====监听蓝牙变化=====');
							if(res.available){
								if(res.discovering){
									that.stopLanya(); //若找到目标蓝牙  停止搜索
								}
								uni.startBluetoothDevicesDiscovery({
									success(res) {
										console.log(res,'====开始搜寻附近的蓝牙外围设备====');
									}
								})
							}else{
								index.show_tips('本机的蓝牙不可用');
							}
						}
					})
				},
				fail(err) {
					console.log(err,'====errrr======')
				}
			})
		}
	},
	onLoad() {
		that=this;
		let user=uni.getStorageSync('user');
		this.user=user;
		this.usertype=user.userType;
		if(this.usertype == 0){
			that.getList();
		}
		if(this.usertype == 1){
		   this.getKdUserInfo(user,0);
		   //打开蓝牙设备
		   that.openBluetoothAdapter();
		}
	}
}
</script>

<style>
@import url("../css/common.css");
@import url("../css/check.css");
</style>
