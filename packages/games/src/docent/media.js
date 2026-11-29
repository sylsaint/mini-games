const cc = 'https://creativecommons.org/';
const commons = 'https://commons.wikimedia.org/wiki/File:';
const asset = (key,label,slug,author,license,licensePath) => ({key,label,url:commons+slug,author,license,licenseUrl:cc+licensePath});
const by4 = (key,label,slug) => asset(key,label,slug,'Windmemories','CC BY-SA 4.0','licenses/by-sa/4.0/');
export const detailPhotos = {
  0:[asset('boat','整器 · 两个器耳与网格','National_Museum_of_China_2014.02.01_15-10-05.jpg','Zhangzhugang','CC BY-SA 3.0','licenses/by-sa/3.0/')],
  1:[by4('jade','整器 · 十九节玉琮','20251026_Jade_Cong_of_Liangzhu_Culture.jpg')],
  2:[by4('ding','整器 · 双耳、圆腹与三足','20251026_Zi_Long_Ding_01.jpg')],
  3:[
    asset('panfull','整器 · 四边与盘内','Guojizibai_pan_01.jpg','smartneddy','CC BY-SA 3.0','licenses/by-sa/3.0/'),
    asset('pan','铭文拓片 · 不是器物照片','Guo_Ji_Zi_Bai_pan_inscription.jpg','作者不详','公有领域标记','publicdomain/mark/1.0/'),
  ],
  4:[by4('rhino','整器 · 犀牛侧面','20251026_Rhinoceros-shaped_Bronze_Zun.jpg')],
  5:[asset('guard','整件武士石刻（成对石刻之一）','Later_Liang_Painted_Stone_Relief_of_Warrior.jpg','Gary Todd','CC0 1.0','publicdomain/zero/1.0/')],
};
