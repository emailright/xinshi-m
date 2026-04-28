import Config from './config'
class Base{
	constructor() {
	    this.img_url = Config.img_url
		this.base_qequest_url = Config.requset_url; //api接口基础地址
		this.base_qequest_url_user = Config.requset_url_user; //接口地址
		this.base_wx_login_url = Config.wx_login_url;
		this.base_wx_order_pay_url = Config.wx_order_pay_url; //支付地址
		this.apikey = Config.apikey;
	}
	//不带权限的验证
	requsetGet(params) {
		var that=this;
		let url=that.base_qequest_url_user+params.url;
		let data = params.data
		for (let key in data) {
			if (data[key] === '' || data[key] === null || data[key] === undefined) {
				delete data[key]
			}
		}
		uni.request({
			url:url,
			method:params.method || 'GET',
			data:data || {},
			success: (res) => {
				//return res;
				params.sCallBack && params.sCallBack(res);
				return;
			},
			fail: (err) => {
				console.log(url,'===url===')
				console.log(err,'==报错信息==');
			}
		})
	}
	//带权限的验证
	requestUser(params) {
		var that=this;
		let url=that.base_qequest_url_user + params.url;
		let data = params.data
		for (let key in data) {
			if (data[key] === '' || data[key] === null || data[key] === undefined) {
				delete data[key]
			}
		}
		uni.request({
			url:url,
			method:params.method || 'GET',
			data:data || {},
			header:{
				'Authorization':'Bearer '+uni.getStorageSync('token')
			},
			success: (res) => {
				// return res;
				params.sCallBack && params.sCallBack(res);
				return;
			},
			fail: (err) => {
				console.log(err,'==报错信息==');
			}
		})
	}
	//清除登录信息
	clearLogin() {
		this.show_tips('token过期，请先登录');
		uni.removeStorageSync('user');
		uni.removeStorageSync('token');
	}
	//验证是否登录
	isLoginShow() {
		if(!uni.getStorageSync('user') && !uni.getStorageSync('token')){
			return false;
		}
		return true;
	}
	//跳转tab
	switch_tab(url) {
		uni.switchTab({
			url: url
		})
	}
	//跳转页面
	navigate_to(url) {
		uni.navigateTo({
			url: url,
			animationType: 'pop-in',
			animationDuration: 200
		})
	}
	//页面返回
	navigate_back(delta) {
		uni.navigateBack({
			delta: delta || 1,
		});
	}
	//弹出框
	show_modal(params, callBack) {
		uni.showModal({
			title: params.title || '提示',
			content: params.content || '网络错误...',
			showCancel: params.showCancel === false ? false : true,
			cancelText: params.cancelText || '取消',
			success: function(res) {
				callBack(res);
			}
		});
	}
	//获取input的值
	get_input_val(event) {
		return event.target.value;
	};
	//数组去重
	unique_arr(arr) {
		var hash = [];
		for (var i = 0; i < arr.length; i++) {
			if (hash.indexOf(arr[i]) == -1) {
				hash.push(arr[i]);
			}
		}
		return hash;
	}
	//判断是否为手机号
	is_phone_number(tel) {
		console.log(tel)
		var reg = /^1[3|4|5|6|7|8][0-9]{9}$/;
		return reg.test(tel);
	}
	//判断验证码是否正确
	is_code_number(code) {
		var reg = /^[0-9]{6}$/;
		return reg.test(code);
	}
	
	//提示框
	show_tips(options) {
		console.log(options)
		uni.showToast({
			title: options || '加载中...',
			icon: 'none',
			duration: 2000
		});
	}
	//根据下标删除数组元素
	delete_arr_index(arr, index) {
		arr.splice(index, 1);
		return arr;
	}
	//验证邮箱
	checkemail(email) {
		let paten=/^([a-zA-Z]|[0-9])(\w|\-)+@[a-zA-Z0-9]+\.([a-zA-Z]{2,4})$/;
		if(email.test(paten)){
			return true;
		}else{
			return false;
		}
	}
	//验证手机号
	telfun(tel) {
		let panten=/^1[3|4|5|7|8][0-9]{9}$/;
		if(panten.test(tel)){
			return true;
		}else{
			return false;
		}
	}
	
	//把时间戳转换成日期
	  timestampToTime(timestamp) {
			var date = new Date(timestamp );//时间戳为10位需*1000，时间戳为13位的话不需乘1000
			var Y = date.getFullYear() + '-';
			var M = (date.getMonth()+1 < 10 ? '0'+(date.getMonth()+1) : date.getMonth()+1) + '-';
			var D = date.getDate() + ' ';
			var h = date.getHours() + ':';
			var m = date.getMinutes() + ':';
			var s = date.getSeconds();
			//return Y+M+D+h+m+s;
			return Y+":"+M+':'+D;
	}
	
	//把时间戳转换成日期
	  getTimeDate() {
			var date = new Date();//时间戳为10位需*1000，时间戳为13位的话不需乘1000
			var Y = date.getFullYear() + '-';
			var M = (date.getMonth()+1 < 10 ? '0'+(date.getMonth()+1) : date.getMonth()+1) + '-';
			var D = date.getDate() + '';
			var h = date.getHours() + ':';
			var m = date.getMinutes() + ':';
			var s = date.getSeconds();
			//return Y+M+D+h+m+s;
			return Y+M+D;
	}
	
	//处理富文本编辑器图片
	srcreplace(a) {
		var b = /<img [^>]*src=['"]([^'"]+)[^>]*>/g;
		var s = a.match(b);
		var arrs=[];
		for (var i = 0; i < s.length; i++) {
			var srcImg = s[i].replace(b, '$1');//取src面的内容
			arrs.push(srcImg);
		}
		return arrs;
	}
	//保留两位小数
	  keepTwoDecimal(num) {  
		   var result = parseFloat(num);  
		   if (isNaN(result)) {  
			  //alert('传递参数错误，请检查！');  
			  return false;  
		   }  
		   result = Math.round(num * 100) / 100;  
		 return result;  
	}
}
export default Base
