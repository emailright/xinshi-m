<template>
	<view class="content" style="position: relative;">
        <dialogsun></dialogsun>
	  <view class="v-com" v-if="user.userType == 0">
		<view class="title">问题反馈</view>
		<view class="v-form">
			<view class="form-input">
				<label>客户姓名</label>
				<view class="v-inp">
					<input type="text" v-model="formdata.userName" placeholder="请输入姓名" />
				</view>
			</view>
			<view class="form-input">
				<label>手机号</label>
				<view class="v-inp">
					<input type="text" v-model="formdata.userPhone" placeholder="请输入手机号" />
				</view>
			</view>
             <view class="form-input" @click="showYizhan=true">
             	<label>驿站名称     </label>
             	<view class="v-inp">
             		<text>{{yzname}}</text>
             		<view class="fmimg" ><image src="../../static/ico/dow.png"></image></view>
             	</view>
             </view>
            <view class="form-input" @click="showQuestion=true">
            	<label>问题类型</label>
            	<view class="v-inp">
            		<text>{{questionType}}</text>
            		<view class="fmimg" ><image src="../../static/ico/dow.png"></image></view>
            	</view>
            </view>
            <view class="form-input" @click="showWuliu=true">
            	<label>物流公司</label>
            	<view class="v-inp">
            		<text>{{wlname}}</text>
            		<view class="fmimg" ><image src="../../static/ico/dow.png"></image></view>
            	</view>
            </view>
			<view class="form-input">
				<label>运单号</label>
				<view class="v-inp">
					<input type="text" v-model="formdata.waybillNo" placeholder="请填写运单号" />
				</view>
			</view>
            <view class="form-input" v-if="formdata.questionType!='0'">
            	<label>取件码</label>
            	<view class="v-inp">
            		<input type="text" v-model="formdata.code" placeholder="请填写取件码" />
            	</view>
            </view>
			<view class="form-input sk4">
				<label>反馈内容</label>
				<view class="v-inp dff">
					<textarea placeholder="请输入反馈问题" v-model="formdata.question"></textarea>
				</view>
			</view>
			
		</view>
		
		<view style="margin-bottom: 100rpx;">
			<view class="vtn-btn" @click="submits">点击提交</view>
		</view>
	</view>
        <u-select v-model="showYizhan" :list="yzList" @confirm="confirmYizhan"></u-select>
        <u-select v-model="showQuestion" :list="questionTypeList" @confirm="confirmQuestion"></u-select>
        <u-select v-model="showWuliu" :list="wuliuList" @confirm="confirmWuliu"></u-select>
        
		
		<!--快递员身份显示的内容-->
		<view class="kd-tab" v-if="user&&user.userType == 1">
			<view class="kdtab-list">
				<view v-for="(titem,tindex) in tablist" :key="tindex" 
				:class="{'actives':actindex == tindex}" @click="tabfun(titem,tindex)">{{titem.name}}</view>
			</view>
		</view>
		<view class="v-main" v-if="user&&user.userType == 1">
			<block v-if="lists.length>0">
			<view class="v-sen" v-for="(item,index) in lists" :key="index">
				<view class="v-date">
					{{item.expressStationName}}(驿站)
					<label><text>{{item.userName}}</text></label>
				    <view class="v-kms" @click="slfun(item)"><image src="../../static/ico/jtbt.png" mode="widthFix"></image></view>
				</view>
				<view class="v-info">提问时间：{{item.createTime}} </view>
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
				<view class="v-sen">暂无数据</view>
			</block>
		</view>
	</view>
</template>

<script>
import Index from '../index/index-model.js'
import dialogsun from '../../components/dialog.vue'

let index=new Index();
let that=null;
export default {
    name:'welfare',
    components:{
        dialogsun,
    },
	data() {
		return {
            showYizhan:false,
            showQuestion:false,
            showWuliu:false,
			 direction:'below',
			 wuliuList:[],//物流公司
			 wlname:'请选择物流',
             
             yzList:[],//驿站列表
             yzname:'请选择驿站',//驿站名称
             
             questionTypeList:[],
             questionType:'请选择问题类别',
			 formdata:{
				 userId:'',
				 userPhone:'',
				 userName:'',
				 logisticsId:'',
                 expressStationId:'',
                 expressStationName:'',
                 questionType:'',
				 waybillNo:'',
                 code:'',
				 question:'',
				 collegeAreaId:'',//校区id
				 collegeAreaName:'' //校区名称
			 },
			 xqname:'',//校区名称

			 xqlist:[],//校区
			 user:{userType:0},
			 lists:[],//快递员看到的问题列表
			 
			 tablist:[
				 {name:'未答复问题',status:0},
				 {name:'已答复问题',status:1}
			 ],
			 actindex:0
		}
	},
	onLoad() {
		that =this;
		that.getWyliu();
        that.getYizhan();
        that.getQuestionTypeList();
		let user=uni.getStorageSync('user');
		this.user=user;
		console.log(this.user,'===user===')
		this.formdata.userId=user.userId;
		if(uni.getStorageSync('user') || this.user.userType == 1){
			this.getList(0);
		}
	},
	onShow() {
		let user=uni.getStorageSync('user');
		this.user=user;
        this.formdata.userId=user.userId;
		if(uni.getStorageSync('user') || this.user.userType == 1){
			this.getList(0);
		}
        that =this;
        that.getWyliu();
        that.getYizhan();
        that.getQuestionTypeList();
	},
	methods: {
        confirmYizhan(e){
            this.yzname=e[0].label;
            this.formdata.expressStationId=e[0].value;
        },
        confirmQuestion(e){
            this.questionType=e[0].label;
            this.formdata.questionType=e[0].value;
        },
        confirmWuliu(e){
            this.wlname=e[0].label;
            this.formdata.logisticsId=e[0].value;
        },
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
				console.log(res,'====uuu=====')
				if(res.data.code == 200){
					this.lists=res.data.rows;
                    if(param.status==0){
                        console.log(this.lists.length);
                        this.tablist[0].name='未答复问题('+this.lists.length+')'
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
		//查看客户问题
		slfun(item) {
			let url="../user/bookshow?id="+item.id;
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
			
		},
		//获取物流公司列表
		getWyliu() {
			index.getPublicUserMember({},'xinshi/logistics/list','get',res=>{
				if(res.data.code == 200){
                    that.wuliuList=[];
                    res.data.rows.forEach(item=>{
                        let obj={
                            value:item.id,
                            label:item.name
                        };
                        that.wuliuList.push(obj);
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
        
        //获取驿站列表
        getYizhan() {
        	index.getPublicUserMember({},'xinshi/station/list','get',res=>{
        		if(res.data.code == 200){
                    that.yzList=[];
                    res.data.rows.forEach(item=>{
                        let obj={
                            value:item.id,
                            label:item.name
                        };
                        that.yzList.push(obj);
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
        
        //获取 问题类别 列表
        getQuestionTypeList() {
        	index.getPublicUserMember({},'system/dict/data/list?dictType=xs_question_type','get',res=>{
        		if(res.data.code == 200){
                    that.questionTypeList=[];
                    res.data.rows.forEach(item=>{
                        let obj={
                            value:item.dictValue,
                            label:item.dictLabel
                        };
                        that.questionTypeList.push(obj);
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
		//获取校区
		/* getXq() {
			index.getPublicUserMember({},'xinshi/collegearea/list','get',res=>{
				if(res.data.code == 200){
					this.xqlist=res.data.rows;
				}
				if(res.data.code == 401){
					index.clearLogin();//清除登录信息
					setTimeout(function(){
						index.switch_tab('../user/user');
					},200)
				}
			})
		}, */
        //提交
		submits() {
            this.formdata.userName=this.formdata.userName.trim();
			if(!this.formdata.userName){
				index.show_tips('客户姓名不能为空');
				return false;
			}
            
            this.formdata.userPhone=this.formdata.userPhone.trim();
			if(!this.formdata.userPhone){
				index.show_tips('客户电话不能为空');
				return false;
			}
            
            if(this.formdata.expressStationId==''){
            	index.show_tips('请选择驿站');
            	return false;
            }
			/* if(this.formdata.logisticsId==''){
				index.show_tips('请选择物流公司');
				return false;
			} */
            
            if(this.formdata.questionType==''){
            	index.show_tips('请选择问题类型');
            	return false;
            }
            
            this.formdata.waybillNo=this.formdata.waybillNo.trim();
            if(!this.formdata.waybillNo){
            	index.show_tips('运单号不能为空');
            	return false;
            }
            
            if(this.formdata.code){
                this.formdata.code=this.formdata.code.trim();
            }
            
            /* if(this.formdata.questionType!='0' &&  this.formdata.code==''){
            	index.show_tips('取件码不能为空');
            	return false;
            } */
            
            if(this.formdata.questionType=='0'){
                this.formdata.code=='';
            }
            
			/* if(this.formdata.question==''){
				index.show_tips('请认真填写反馈内容');
				return false;
			} */
			/* if(this.formdata.collegeAreaId == ''){
				index.show_tips('请选择校区');
				return false;
			} */
			// console.log(this.formdata,'===submit====')
			index.getPublicUserMember(this.formdata,'xinshi/question','post',res=>{
				if(res.data.code == 200){
					// index.show_tips('提交成功，请耐心等待');
                    uni.showToast({
                        title:'提交成功'
                    })
					setTimeout(function(){
						index.navigate_to('../user/booklist');
						//this.$forceUpdate();//强制刷新
					},200);
				}else{
					index.show_tips(res.data.msg);
					return false;
				}
			})
		}
	}
}
</script>

<style>
@import url("../css/common.css");
@import url("../css/addnew.css");
</style>
