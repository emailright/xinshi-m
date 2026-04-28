/**
 * 定义配置文件
 *baseUrl:接口服务器对应的url地址
 * imgUrl：本地图片地址
 * */
const store={
	//baseUrl:'http://localhost:9006/xinshi/',
    baseUrl:'https://www.guhuawangluo.com/xinshi-api/',
	imgUrl:'',
	userid:uni.getStorageSync('userid')
}

const urlhref=function(url){
	uni.navigateTo({
		url:url
	});
}
const tips=function(title,icon='none'){
	uni.showToast({
		title:title,
		icon:icon
	})
}

const post=function(url,data=''){
	uni.request({
		url:url,
		method:'POST',
		data:data,
		success: (res) => {
			return res.data;
		},
		fail: (err) => {
			uni.showToast({
				title:'系统开小差了',
				icon:'none'
			})
		}
	})
}

const get=function(url,data=''){
	uni.request({
		url:url,
		method:'GET',
		data:data,
		success: (res) => {
			return res.data;
		},
		fail: (err) => {
			uni.showToast({
				title:'系统开小差了',
				icon:'none'
			})
		}
	})
}

//导出常量
export default{
	store,
	urlhref,
	tips,
	get,
	post
}
