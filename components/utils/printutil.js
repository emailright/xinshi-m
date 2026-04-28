const base = require('./base64gb2312');

/**
 * 初始化纸张
 * 0 整个标签的横向偏移量
 * 200 横向分辨率
 * 200 纵向分辨率
 * @param height 150 标签的高度
 * @param number 1 要打印的标签数量
 */
const printUtil = function (height, number) {
  let h = 800;
  let n = 1;
  if (height) {
    h = height;
  }
  if (number) {
    n = number
  }
  this.str = "! 0 200 200 " + h + " " + n + "\r\n"
    +"COUNTRY CHINA "+ "\r\n"
    +"PAGE - WIDTH 576 "+ "\r\n"
    
};

/**
 * 设置字体放大背数
 *  @param w : 1~10倍
 *  @param h : 1~10倍
 */
printUtil.prototype.setFontWidthAndHeight = function (w, h) {
  return this.str = this.str.concat('SETMAG ' + w + ' ' + h + '\r\n');
};

/**
 * 打印文本且换行
 * @param {*} fontSize 字体大小 取值 1 : 8*12大小 ; 55 : 16*16大小 ; 4 : 32*32大小 其他默认 24*24大小
 * @param {*} x 横向起始位置
 * @param {*} y 纵向起始位置
 * @param {*} text 要打印的文本
 */
printUtil.prototype.printlnText = function (fontSize, x, y, text) {
  let t = 8;
  if (fontSize) {
    t = fontSize;
  }
  return this.str = this.str.concat('TEXT ' + t + ' 0 ' + x + ' ' + y + ' ' + text + '\r\n');
};
/**
 * 打印文本且换行 逆时针旋转270度，纵向打印文本
 * @param {*} fontSize 字体大小 取值 1 : 8*12大小 ; 55 : 16*16大小 ; 4 : 32*32大小 其他默认 24*24大小
 * @param {*} x 横向起始位置
 * @param {*} y 纵向起始位置
 * @param {*} text 要打印的文本
 */
printUtil.prototype.printlnText270 = function (fontSize, x, y, text) {
  let t = 8;
  if (t) {
    t = fontSize;
  }
  return this.str = this.str.concat('TEXT270 ' + t + ' 0 ' + x + ' ' + y + ' ' + text + '\r\n');
};
/**
 * 
 * @param {} x0 起点的x坐标
 * @param {} y0 起点的y坐标
 * @param {} x1 终点的x坐标
 * @param {} y1 终点的y坐标
 * @param {} width 线宽
 */
printUtil.prototype.printLine = function (x0, y0, x1, y1, width) {
  return this.str = this.str.concat('LINE ' + x0 + ' ' + y0 + ' ' + x1 + ' ' + y1 + ' ' + width + '\r\n');
};
/**
 * 打印横向条码和文字
 * @param {} x 横向起始位置
 * @param {} y 纵向起始位置
 * @param {} height 条码的高度
 * @param {} data 条码数据
 * 参数解释：BARCODE 横向，128 条码类型，2 窄条的单位宽度 ，1 宽条和窄条的比率 0：1.5:1  1：2.0:1  2：2.5:1  3：3.0:1  ...
 */
printUtil.prototype.printSweepCodeAndText = function (x, y, height, data) {
  this.setSweepCodeText();
  this.str = this.str.concat('BARCODE 128 2 1 ' + height + ' ' + x + ' ' + y + ' ' + data + '\r\n');
  this.setSweepCodeTextEnd();
  return this.str;
};
/**
 * 打印横向条码
 * @param {} x 横向起始位置
 * @param {} y 纵向起始位置
 * @param {} height 条码的高度
 * @param {} data 条码数据
 * 参数解释：BARCODE 横向，128 条码类型，2 窄条的单位宽度 ，1 宽条和窄条的比率 0：1.5:1  1：2.0:1  2：2.5:1  3：3.0:1  ...
 */
printUtil.prototype.printSweepCode = function (x, y, height, data) {
  return this.str = this.str.concat('BARCODE 128 3 1 ' + height + ' ' + x + ' ' + y + ' ' + data + '\r\n');
};

/**
 * 设置横向条码文本起始
 */
printUtil.prototype.setSweepCodeText = function () {
  return this.str = this.str.concat('BARCODE-TEXT 7 0 5\r\n');
};
/**
 * 设置横向条码文本结束
 */
printUtil.prototype.setSweepCodeTextEnd = function () {
  return this.str = this.str.concat('BARCODE-TEXT OFF\r\n');
};

//设置 加粗2  取消加粗0
printUtil.prototype.setBold = function (value) {
  return this.str = this.str.concat('SETBOLD '+value+'\r\n');
};

//设置字符间距5  取消0
printUtil.prototype.setSp = function (value) {
  return this.str = this.str.concat('SETSP '+value+'\r\n');
};

//设置图片  200*100像素图片， 宽设置为25 高为100   即宽
printUtil.prototype.setEg = function (w,h,x,y,data) {
  return this.str = this.str.concat('EG '+w+' '+h+' '+x+' '+y+' '+data+'\r\n');
};

/**
 * 设置纵向条码文本起始
 */
printUtil.prototype.setSweepCodeTextVertical = function () {
  return this.str = this.str.concat('VBARCODE-TEXT 7 0 5\r\n');
};
/**
 * 设置纵向条码文本结束
 */
printUtil.prototype.setSweepCodeTextEndVertical = function () {
  return this.str = this.str.concat('VBARCODE-TEXT OFF\r\n');
};

/**
 * 纵向打印条码和文字
 * @param {} x 横向起始位置
 * @param {} y 纵向终点位置
 * @param {} height 条码的高度
 * @param {} data 条码数据
 * VBARCODE 纵向，128 条码类型，4 窄条的单位宽度 ，2 宽条和窄条的比率 0：1.5:1  1：2.0:1  2：2.5:1  3：3.0:1  ...
 */
printUtil.prototype.printSweepCodeAndTextVertical = function (x, y, height, data) {
  this.setSweepCodeTextVertical();
  this.str = this.str.concat('VBARCODE 128 4 2 ' + height + ' ' + x + ' ' + y + ' ' + data + '\r\n');
  this.setSweepCodeTextEndVertical();
  return this.str;
};

/**
 * 纵向打印条码
 * @param {} x 横向起始位置
 * @param {} y 纵向终点位置
 * @param {} height 条码的高度
 * @param {} data 条码数据
 * VBARCODE 纵向，128 条码类型，3 窄条的单位宽度 ，2 宽条和窄条的比率 0：1.5:1  1：2.0:1  2：2.5:1  3：3.0:1  ...
 */
printUtil.prototype.printSweepCodeVertical = function (x, y, height, data) {
  return this.str = this.str.concat('VBARCODE 128 3 2 ' + height + ' ' + x + ' ' + y + ' ' + data + '\r\n');
};

/**
 * 二维码
 * @param {} x 横向起始位置
 * @param {} y 纵向起始位置
 * @param {} WAndH 二维码宽高,范围:1~32
 * @param {} data 填入二维码的数据
 */
printUtil.prototype.printQRCode = function (x, y, wAndH, data) {
  return this.str = this.str.concat('BARCODE QR ' + x + ' ' + y + ' M 2 U ' + wAndH + '\r\nMA,' + data + '\r\nENDQR\r\n');
};

/**
 * 对齐方式  center right left
 * @param {*} alignMethod 
 */
printUtil.prototype.setAlign = function (alignMethod) {
  return this.str = this.str.concat(alignMethod.toUpperCase() + '\r\n');
};

/**
 * 打印矩形框
 * @param {} x0 左上角x坐标 
 * @param {*} y0 左上角y坐标
 * @param {*} x1 右下角X坐标
 * @param {*} y1 右下角y坐标
 */
printUtil.prototype.printBox = function (x0, y0, x1, y1) {
  return this.str = this.str.concat('BOX ' + x0 + ' ' + y0 + ' ' + x1 + ' ' + y1 + ' 2' + '\r\n');
};

/**
 * 获取数据数组
 */
printUtil.prototype.getData = function () {
  this.str = this.str.concat('FORM\r\nPRINT\r\n');
  let t = this.str;
  
  /*
  t="! 0 200 200 1000 1\r\n" +
	"PAGE - WIDTH 576\r\n" +
    "COUNTRY CHINA\r\n" +
	"BOX 0 0 576 735 2\r\n" +
	"LINE 0 88 576 88 1\r\n" +
	"LINE 0 216 576 216 1\r\n" +
	"LINE 0 296 576 296 1\r\n" +
	"LINE 0 440 528 440 1\r\n" +
	"LINE 0 568 528 568 1\r\n" +
	"LINE 0 735 528 735 1\r\n" +
	"LINE 528 296 528 735 1\r\n" +
	"LINE 48 296 48 568 1\r\n" +
	"CENTER\r\n" +
	"BARCODE 128 2 3 80 0 100 363604310467\r\n" +
	"SETSP 12\r\n" +
	"T 8 0 0 188 363604310467\r\n" +
	"SETSP O\r\n" +
	"SETMAG 2 2 \r\n" +
	"T 8 0 0  236 上海 上海市 长宁区\r\n" +
	"SETMAG 1 1 \r\n" +
	"LEFT\r\n" +
	"SETBOLD 1\r\n" +
	"T 8 0 64 295 shendatong \r\n" +
	"T 4 0 64 320 申大通 13826614987\r\n" +
	"T 4 0 64 363 上海市宝山区共和新路 4719 弄共\r\n" +
	"T 4 0 64 395 和小区 12 号 306 室\r\n" +
	"SETBOLD 0\r\n" +
	"T 8 0 13.6 334.4 收\r\n" +
	"T 8 0 13.6 380.4 件\r\n" +
	"T 8 0 13.6 470.4 发\r\n" +
	"T 8 0 13.6 516.4 件\r\n" +
	"T 16 0 64 441 kuaixiaobao \r\n" +
	"T 8 0 64 466 快小宝 13826614987\r\n" +
	"T 8 0 64 500.8 上海市长宁区北翟路 1178 号（鑫达商务楼）\r\n" +
	"T 8 0 64 528.8 1号楼 305 室\r\n" +
	"T 8 0 541.6 400 派\r\n" +
	"T 8 0 541.6 464 件\r\n" +
	"T 8 0 541.6 528 联\r\n" +
	"T 8 0 16 586.4 签收人/ 签收时间\r\n" +
	"T 55 0 16 615.2 你的签字代表您已验收此包裹，并已确认商品信息\r\n" +
	"T 55 0 16 639.2 无误, 包装完好, 没有划痕, 破损等表面质量问题。\r\n" +
	"T 55 0 16 663.2 It means that you have accepted the package\r\n" +
	"T 55 0 16 687.2 and confirmed that the product information\r\n" +
	"T 55 0 16 711.2 is correct, no scratches and quality problems\r\n" +
	"T 8 0 450 711.2 月  日\r\n" +
	"BOX 0 763 576 1046 2\r\n" +
	"LINE 0 852 576 852 1\r\n" +
	"LINE 0 988 528 988 1\r\n" +
	"LINE 48 852 48 988 1\r\n" +
	"LINE 0 1046 576 1046 1\r\n" +
	"LINE 528 852 528 1046 1\r\n" +
	"BARCODE 128 1 3 36 352 786 363604310467\r\n" +
	"SETSP 10\r\n" +
	"T 55 0 352 822 363604310467\r\n" +
	"SETSP 0\r\n" +
	"T 8 0 13.6 886.4 发\r\n" +
	"T 8 0 13.6 932.4 件\r\n" +
	"T 16 0 64 850 kuaixiaobao \r\n" +
	"T 8 0 64 880 快小宝 13826514987\r\n" +
	"T 8 0 64 916.8 上海市长宁区北翟路 1178 号（鑫达商务楼）\r\n" +
	"T 8 0 64 944.8 1号楼 305\r\n" +
	"T 8 0 541.6 884 客\r\n" +
	"T 8 0 541.6 938 户\r\n" +
	"T 8 0 541.6 982 联\r\n" +
	"T 8 0 16 1004 物品：\r\n" +
	"BOX 0 1076 576 1484 2\r\n" +
	"LINE 0 1156 576 1156 1\r\n" +
	"LINE 0 1292 528 1292 1\r\n" +
	"LINE 0 1428 528 1428 1\r\n" +
	"LINE 0 1484 576 1484 1\r\n" +
	"LINE 48 1156 48 1428 1\r\n" +
	"LINE 528 1156 528 1484 1\r\n" +
	"BARCODE 128 1 3 36 352 1092 363604310467\r\n" +
	"SETSP 10\r\n" +
	"T 55 0 352 1128 363604310467 \r\n" +
	"SETSP 0\r\n" +
	"T 8 0 13.6 1190.4 收\r\n" +
	"T 8 0 13.6 1236.4 件\r\n" +
	"T 8 0 13.6 1326.4 发\r\n" +
	"T 8 0 13.6 1372.4 件\r\n" +
	"T 8 0 64 1154 shendatong \r\n" +
	"T 8 0 64 1185 申大通 13826514987\r\n" +
	"T 8 0 64 1220.8 上海市宝山区共和新路4719弄共和小区12\r\n" +
	"T 8 0 64 1248.8 1号楼305室\r\n" +
	"T 16 0 64 1290 kuaixiaobao \r\n" +
	"T 8 0 64 1320 快小宝 13826514987\r\n" +
	"T 8 0 64 1356.8 上海市长宁区北翟路1178号（鑫达商务楼）\r\n" +
	"T 8 0 64 1384.8 1号楼305室\r\n" +
	"T 8 0 541.6 1240.8 寄\r\n" +
	"T 8 0 541.6 1310.8 件\r\n" +
	"T 8 0 541.6 1380.8 联\r\n" +
	"T 8 0 13.6 1442 物品：\r\n" +
    "FORM\r\n" +
	"PRINT\r\n";
  */  
  console.log(t,'--t--');
  let a = [],
    n = 0;
  for (; n < Math.ceil(t.length / 10); n++) {
    a[n] = wx.base64ToArrayBuffer(base.encode64gb2312(t.substr(n * 10, 10)));
  }
  return a;
};

module.exports = printUtil;