<script>
	export default {
    globalData:{
      userItem:{}
    },
    
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
    @import "uview-ui/index.scss";
    
    page{
        width: 750rpx;
    }
</style>
