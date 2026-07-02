const STORAGE_KEY = "breakfast-spinner-menu";
const INTERFACE_STORAGE_KEY = "breakfast-spinner-interface";
const CATEGORY_STORAGE_KEY = "breakfast-spinner-category";
const ALL_CATEGORY = "全部系列";
const menuCategories = [
  "套餐系列",
  "店長推薦",
  "鐵板麵系列",
  "烤吐司系列",
  "歐式燒餅系列",
  "果醬系列",
  "蛋餅系列",
  "漢堡系列",
  "焗烤系列",
  "乳酪餅系列",
  "墨西哥捲餅系列",
  "柏瑪森系列",
  "可頌系列",
  "美味小點",
  "飲料系列",
  "特調・研磨咖啡系列",
];

function menuItem(category, name, description) {
  return {
    id: crypto.randomUUID(),
    category,
    name,
    description,
  };
}

const defaultMenu = [
  menuItem("套餐系列", "雙牛起司堡套餐", "$155｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "美式脆雞堡套餐", "$140｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "金蝦黑堡套餐", "$130｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "起飛嫩雞堡套餐", "$130｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "德式香腸帕瑪森套餐", "$140｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "海陸帕瑪森套餐", "$140｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "沙嗲咖哩雞佐胖酥雞原/嫩套餐", "$120｜套餐系列｜可選原味或嫩雞。"),
  menuItem("套餐系列", "義式檸檬雞柳麵套餐", "$125｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "歐式薯泥沙拉套餐", "$120｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "法式香蒜帕瑪森套餐", "$120｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "招牌總匯套餐", "$115｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "經濟套餐", "$105｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "雙層豬肉起司堡套餐", "$115｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "日式醬爆燒肉炒麵套餐", "$105｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "嫩煎里肌鐵板麵套餐", "$105｜套餐系列｜圖片左側菜單品項。"),
  menuItem("套餐系列", "歡樂兒童餐", "$100｜套餐系列｜圖片左側菜單品項。"),
  menuItem("店長推薦", "中式套餐", "$135｜店長推薦｜圖片左側菜單品項。"),
  menuItem("店長推薦", "義式咔滋麵套餐", "$165｜店長推薦｜可選原味或辣味。"),
  menuItem("店長推薦", "海派全餐", "$159｜店長推薦｜可選原味或辣味。"),
  menuItem("店長推薦", "西式套餐", "$145｜店長推薦｜圖片左側菜單品項。"),
  menuItem("鐵板麵系列", "洋蔥鐵板麵", "$130 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "雙醬牛肉起司麵", "$110 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "牛肉起司麵", "$85 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "蘑菇鐵板麵", "$85 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "厚切豬排鐵板麵", "$85 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "脆皮雞腿排鐵板麵", "$85 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "時蔬鮪魚鐵板麵", "$85 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "金鑽鐵板麵", "$90 起｜鐵板麵系列｜可依圖片選加蛋或飲料。"),
  menuItem("鐵板麵系列", "香煎海鮮鐵板麵", "$85 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "尼采鐵板麵", "$85 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "雙醬肉排起司麵", "$75 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "培根鐵板麵", "$85 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "黑椒鐵板麵", "$70 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "脆皮鐵板麵", "$55 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "泰式鐵板麵", "$55 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "燻雞/香腸鐵板麵", "$60 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "肉排/培根鐵板麵", "$55 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("鐵板麵系列", "起司/培根鐵板麵", "$50 起｜鐵板麵系列｜可依圖片選加蛋、半熟蛋與飲料。"),
  menuItem("烤吐司系列", "卡滋雞腿總匯", "$95｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "里肌總匯", "$85｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "燻雞總匯", "$85｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "招牌總匯", "$80｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "日式炸豬排", "$100｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "厚切豬排蛋", "$80｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "嫩煎雞腿蛋", "$75｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "咔滋雞腿蛋", "$80｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "卡滋雞腿", "$80｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "里肌蛋吐司", "$65｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "鮪魚蛋", "$55｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "香雞蛋", "$50｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "燻雞/香腸蛋", "$55｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "火腿/培根蛋", "$50｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "肉鬆蛋", "$50｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "起司/火腿蛋", "$45｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "鮮蔬蛋", "$45｜烤吐司系列｜圖片品項。"),
  menuItem("烤吐司系列", "烤總匯", "$35｜烤吐司系列｜圖片品項。"),
  menuItem("歐式燒餅系列", "培根燒餅", "$45｜歐式燒餅系列｜可依圖片選加蛋。"),
  menuItem("歐式燒餅系列", "燻雞燒餅", "$80｜歐式燒餅系列｜可依圖片選加蛋。"),
  menuItem("歐式燒餅系列", "豬排燒餅", "$75｜歐式燒餅系列｜可依圖片選加蛋。"),
  menuItem("歐式燒餅系列", "薯泥沙拉燒餅", "$85｜歐式燒餅系列｜可依圖片選加蛋。"),
  menuItem("歐式燒餅系列", "香煎沙拉燒餅", "$80｜歐式燒餅系列｜可依圖片選加蛋。"),
  menuItem("果醬系列", "草莓厚片", "$35｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "草莓薄片", "$25｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "藍莓厚片", "$35｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "藍莓薄片", "$25｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "花生厚片", "$35｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "花生薄片", "$25｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "奶酥厚片", "$35｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "奶酥薄片", "$25｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "奶油厚片", "$35｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "奶油薄片", "$25｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "香蒜厚片", "$35｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "香蒜薄片", "$25｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "巧克力厚片", "$35｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "巧克力薄片", "$25｜果醬系列｜圖片品項。"),
  menuItem("果醬系列", "雙拼果醬吐司", "$35｜果醬系列｜圖片品項。"),
  menuItem("蛋餅系列", "鮪魚蛋餅", "$55｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "熱狗蛋餅", "$50｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "嫩煎蛋餅", "$50｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "培根蛋餅", "$45｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "火腿蛋餅", "$45｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "起司蛋餅", "$45｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "玉米蛋餅", "$40｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "熱狗蛋餅", "$40｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "薯餅蛋餅", "$40｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "肉鬆蛋餅", "$40｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("蛋餅系列", "總匯蛋餅", "$40｜蛋餅系列｜可依圖片選加起司。"),
  menuItem("漢堡系列", "星星魚堡", "$55｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "牛肉堡", "$55｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "雞里肌漢堡", "$50｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "香雞漢堡", "$45｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "玉米漢堡", "$40｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "豬肉漢堡", "$40｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "薯泥沙拉堡", "$45｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "卡滋雞腿堡", "$54｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "魚排堡", "$45｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "熱狗一號堡", "$35｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "熱狗", "$35｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "麥香雞漢堡", "$45｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "歐姆蛋", "$45｜漢堡系列｜圖片品項。"),
  menuItem("漢堡系列", "小肉豆", "$35｜漢堡系列｜圖片品項。"),
  menuItem("焗烤系列", "焗烤莎莎青醬總匯", "$149｜焗烤系列｜圖片品項。"),
  menuItem("焗烤系列", "焗烤義式紅醬總匯", "$149｜焗烤系列｜圖片品項。"),
  menuItem("焗烤系列", "焗烤沙嗲咖哩總匯", "$159｜焗烤系列｜圖片品項。"),
  menuItem("焗烤系列", "焗烤墨西哥白醬牛堡", "$159｜焗烤系列｜圖片品項。"),
  menuItem("焗烤系列", "焗烤義式紅醬肉醬", "$159｜焗烤系列｜圖片品項。"),
  menuItem("乳酪餅系列", "里肌乳酪餅", "$75｜乳酪餅系列｜可依圖片選加蛋。"),
  menuItem("乳酪餅系列", "培根乳酪餅", "$45｜乳酪餅系列｜可依圖片選加蛋。"),
  menuItem("乳酪餅系列", "鮪魚乳酪餅", "$45｜乳酪餅系列｜可依圖片選加蛋。"),
  menuItem("乳酪餅系列", "鮮蔬乳酪餅", "$50｜乳酪餅系列｜可依圖片選加蛋。"),
  menuItem("乳酪餅系列", "果醬乳酪餅", "$35｜乳酪餅系列｜圖片品項。"),
  menuItem("墨西哥捲餅系列", "卡滋雞腿捲", "$95｜墨西哥捲餅系列｜可依圖片選加蛋。"),
  menuItem("墨西哥捲餅系列", "鮪魚捲", "$99｜墨西哥捲餅系列｜可依圖片選加蛋。"),
  menuItem("墨西哥捲餅系列", "香煎雞肉捲", "$89｜墨西哥捲餅系列｜可依圖片選加蛋。"),
  menuItem("墨西哥捲餅系列", "嫩煎里肌捲", "$86｜墨西哥捲餅系列｜可依圖片選加蛋。"),
  menuItem("墨西哥捲餅系列", "燻雞/培根捲", "$70｜墨西哥捲餅系列｜可依圖片選加蛋。"),
  menuItem("墨西哥捲餅系列", "薯泥沙拉捲", "$70｜墨西哥捲餅系列｜可依圖片選加蛋。"),
  menuItem("柏瑪森系列", "牛肉起司", "$105｜柏瑪森系列｜圖片品項。"),
  menuItem("柏瑪森系列", "德式香腸", "$100｜柏瑪森系列｜圖片品項。"),
  menuItem("柏瑪森系列", "義式雞腿", "$90｜柏瑪森系列｜圖片品項。"),
  menuItem("柏瑪森系列", "嫩煎里肌", "$85｜柏瑪森系列｜圖片品項。"),
  menuItem("柏瑪森系列", "燻雞", "$85｜柏瑪森系列｜圖片品項。"),
  menuItem("柏瑪森系列", "薯泥沙拉", "$70｜柏瑪森系列｜圖片品項。"),
  menuItem("柏瑪森系列", "火腿/培根", "$70｜柏瑪森系列｜圖片品項。"),
  menuItem("可頌系列", "薯泥雞腿燒烤", "$95｜可頌系列｜圖片品項。"),
  menuItem("可頌系列", "嫩煎里肌", "$95｜可頌系列｜圖片品項。"),
  menuItem("可頌系列", "鮪魚", "$85｜可頌系列｜圖片品項。"),
  menuItem("可頌系列", "燻雞", "$85｜可頌系列｜圖片品項。"),
  menuItem("可頌系列", "培根", "$80｜可頌系列｜圖片品項。"),
  menuItem("可頌系列", "火腿", "$75｜可頌系列｜圖片品項。"),
  menuItem("可頌系列", "薯泥沙拉", "$75｜可頌系列｜圖片品項。"),
  menuItem("美味小點", "星星魚塊", "$59｜美味小點｜圖片品項。"),
  menuItem("美味小點", "薯條", "$40｜美味小點｜圖片品項。"),
  menuItem("美味小點", "麥克雞塊", "$55｜美味小點｜圖片品項。"),
  menuItem("美味小點", "洋蔥圈", "$50｜美味小點｜圖片品項。"),
  menuItem("美味小點", "炸餃", "$40｜美味小點｜圖片品項。"),
  menuItem("美味小點", "蘿蔔糕", "$40｜美味小點｜圖片品項。"),
  menuItem("美味小點", "薯餅", "$40｜美味小點｜圖片品項。"),
  menuItem("美味小點", "雞米花", "$45｜美味小點｜圖片品項。"),
  menuItem("美味小點", "雞柳條", "$54｜美味小點｜圖片品項。"),
  menuItem("美味小點", "起司薯條", "$45｜美味小點｜圖片品項。"),
  menuItem("美味小點", "熱狗", "$35｜美味小點｜圖片品項。"),
  menuItem("美味小點", "歐姆蛋", "$45｜美味小點｜圖片品項。"),
  menuItem("美味小點", "烤總匯", "$45｜美味小點｜圖片品項。"),
  menuItem("美味小點", "小肉豆", "$35｜美味小點｜圖片品項。"),
  menuItem("飲料系列", "紅茶", "$25 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "豆漿", "$25 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "奶茶", "$25 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "無糖綠茶", "$25 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "薏仁漿", "$30 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "柳橙汁", "$25 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "蘋果柳橙汁", "$25 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "百香果汁", "$25 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "鮮奶茶", "$45 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "薏仁牛奶", "$45 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "豆奶茶", "$45 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "可可", "$45 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("飲料系列", "可可歐蕾", "$30 起｜飲料系列｜可選冰/熱與容量。"),
  menuItem("特調・研磨咖啡系列", "拿鐵咖啡", "$60 起｜特調・研磨咖啡系列｜可選冰/熱與容量。"),
  menuItem("特調・研磨咖啡系列", "特調咖啡", "$50 起｜特調・研磨咖啡系列｜可選冰/熱與容量。"),
  menuItem("特調・研磨咖啡系列", "美式咖啡", "$45 起｜特調・研磨咖啡系列｜可選冰/熱與容量。"),
  menuItem("特調・研磨咖啡系列", "原味咖啡", "$50 起｜特調・研磨咖啡系列｜可選冰/熱與容量。"),
  menuItem("特調・研磨咖啡系列", "鮮奶", "$55 起｜特調・研磨咖啡系列｜可選冰/熱與容量。"),
];

const palette = ["#d6472f", "#f2b544", "#2f7a5f", "#4078a8", "#c66a3d", "#6e8b4f", "#9b4f69", "#3c8c88"];

const canvas = document.querySelector("#wheelCanvas");
const ctx = canvas.getContext("2d");
const wheelLabels = document.createElement("div");
const interfaceSelect = document.querySelector("#interfaceSelect");
const categorySelect = document.querySelector("#categorySelect");
const wheelInterface = document.querySelector("#wheelInterface");
const cardInterface = document.querySelector("#cardInterface");
const spinButton = document.querySelector("#spinButton");
const cardSpinButton = document.querySelector("#cardSpinButton");
const cardWindow = document.querySelector("#cardWindow");
const cardNumber = document.querySelector("#cardNumber");
const cardName = document.querySelector("#cardName");
const cardDescription = document.querySelector("#cardDescription");
const resetButton = document.querySelector("#resetButton");
const mobileMenuToggle = document.querySelector("#mobileMenuToggle");
const menuSection = document.querySelector("#menuSection");
const menuForm = document.querySelector("#menuForm");
const itemIdInput = document.querySelector("#itemId");
const mealNameInput = document.querySelector("#mealName");
const mealCategorySelect = document.querySelector("#mealCategory");
const mealDescriptionInput = document.querySelector("#mealDescription");
const saveButton = document.querySelector("#saveButton");
const cancelEditButton = document.querySelector("#cancelEditButton");
const menuList = document.querySelector("#menuList");
const itemCount = document.querySelector("#itemCount");
const resultPanel = document.querySelector(".result-panel");
const resultName = document.querySelector("#resultName");
const resultDescription = document.querySelector("#resultDescription");

let menuItems = loadMenu();
let currentInterface = loadInterface();
let currentCategory = loadCategory();
let currentRotation = 0;
let isSpinning = false;
let selectedItemId = "";

wheelLabels.className = "wheel-labels";
canvas.insertAdjacentElement("afterend", wheelLabels);
renderCategoryOptions();
interfaceSelect.value = currentInterface;
categorySelect.value = currentCategory;
applyInterface();
drawWheel();
renderMenu();
renderCardPreview();
updateSpinState();

interfaceSelect.addEventListener("change", () => {
  currentInterface = interfaceSelect.value;
  localStorage.setItem(INTERFACE_STORAGE_KEY, currentInterface);
  applyInterface();
  updateSpinState();
});

categorySelect.addEventListener("change", () => {
  currentCategory = categorySelect.value;
  localStorage.setItem(CATEGORY_STORAGE_KEY, currentCategory);
  clearResult();
  syncFormCategory();
  persistAndRender();
});

menuForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = mealNameInput.value.trim();
  const category = mealCategorySelect.value;
  const description = mealDescriptionInput.value.trim();

  if (!name || !category || !description) {
    return;
  }

  const editingId = itemIdInput.value;

  if (editingId) {
    menuItems = menuItems.map((item) => (item.id === editingId ? { ...item, category, name, description } : item));
    exitEditMode();
  } else {
    menuItems = [{ id: crypto.randomUUID(), category, name, description }, ...menuItems];
    menuForm.reset();
    syncFormCategory();
    mealNameInput.focus();
  }

  persistAndRender();
});

cancelEditButton.addEventListener("click", exitEditMode);

resetButton.addEventListener("click", () => {
  const shouldReset = confirm("確定要把菜單恢復成預設早餐清單嗎？");

  if (!shouldReset) {
    return;
  }

  menuItems = defaultMenu.map((item) => ({ ...item, id: crypto.randomUUID() }));
  selectedItemId = "";
  exitEditMode();
  clearResult();
  persistAndRender();
});

spinButton.addEventListener("click", () => {
  spinWheel();
});

cardSpinButton.addEventListener("click", () => {
  spinCards();
});

cardWindow.addEventListener("click", () => {
  spinCards();
});

cardWindow.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    spinCards();
  }
});

mobileMenuToggle.addEventListener("click", () => {
  const isOpen = menuSection.classList.toggle("is-mobile-open");

  mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileMenuToggle.textContent = isOpen ? "收合菜單" : "管理菜單";
});

function spinWheel() {
  const activeItems = getActiveMenuItems();

  if (isSpinning || activeItems.length === 0) {
    return;
  }

  const selectedIndex = Math.floor(Math.random() * activeItems.length);
  const slice = 360 / activeItems.length;
  const selectedMidpoint = selectedIndex * slice + slice / 2;
  const extraSpins = 5 + Math.floor(Math.random() * 3);
  const targetRotation = extraSpins * 360 + (360 - selectedMidpoint);

  isSpinning = true;
  spinButton.disabled = true;
  spinButton.textContent = "轉動中";
  currentRotation += targetRotation;
  canvas.style.transform = `rotate(${currentRotation}deg)`;
  wheelLabels.style.transform = `rotate(${currentRotation}deg)`;
  wheelLabels.style.setProperty("--wheel-rotation", `${currentRotation}deg`);

  window.setTimeout(() => {
    showResult(selectedIndex);
    isSpinning = false;
    spinButton.textContent = "再轉一次";
    updateSpinState();
  }, 4300);
}

function spinCards() {
  const activeItems = getActiveMenuItems();

  if (isSpinning || activeItems.length === 0) {
    return;
  }

  const selectedIndex = Math.floor(Math.random() * activeItems.length);
  let tick = 0;
  let previewIndex = 0;

  isSpinning = true;
  cardSpinButton.disabled = true;
  cardSpinButton.textContent = "抽選中";

  const ticker = window.setInterval(() => {
    previewIndex = (previewIndex + 1 + Math.floor(Math.random() * 4)) % activeItems.length;
    renderCardItem(previewIndex);
    tick += 1;

    if (tick >= 24) {
      window.clearInterval(ticker);
      renderCardItem(selectedIndex);
      showResult(selectedIndex);
      isSpinning = false;
      cardSpinButton.textContent = "再抽一次";
      updateSpinState();
    }
  }, 72);
}

menuList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  const item = menuItems.find((menuItem) => menuItem.id === button.dataset.id);

  if (!item) {
    return;
  }

  if (button.dataset.action === "edit") {
    enterEditMode(item);
  }

  if (button.dataset.action === "delete") {
    menuItems = menuItems.filter((menuItem) => menuItem.id !== item.id);

    if (itemIdInput.value === item.id) {
      exitEditMode();
    }

    if (selectedItemId === item.id) {
      clearResult();
    }

    persistAndRender();
  }
});

function loadInterface() {
  const savedInterface = localStorage.getItem(INTERFACE_STORAGE_KEY);

  if (savedInterface === "cards") {
    return savedInterface;
  }

  return "wheel";
}

function loadCategory() {
  const savedCategory = localStorage.getItem(CATEGORY_STORAGE_KEY);

  if (savedCategory === ALL_CATEGORY || menuCategories.includes(savedCategory)) {
    return savedCategory;
  }

  return ALL_CATEGORY;
}

function loadMenu() {
  try {
    const savedMenu = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (Array.isArray(savedMenu) && savedMenu.length > 0) {
      return savedMenu
        .filter((item) => item.id && item.name && item.description)
        .map((item) => ({
          ...item,
          category: normalizeCategory(item.category || inferCategory(item)),
        }));
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  return defaultMenu;
}

function inferCategory(item) {
  if (item.description?.includes("店長推薦")) {
    return "店長推薦";
  }

  return "套餐系列";
}

function normalizeCategory(category) {
  const categoryAliases = {
    好吐司系列: "烤吐司系列",
    歐式胡椒系列: "歐式燒餅系列",
    蛋糕系列: "果醬系列",
    醬燒排排系列: "墨西哥捲餅系列",
  };
  const normalized = categoryAliases[category] || category;

  if (menuCategories.includes(normalized)) {
    return normalized;
  }

  return "套餐系列";
}

function saveMenu() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(menuItems));
}

function renderCategoryOptions() {
  const pickerOptions = [ALL_CATEGORY, ...menuCategories]
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
  const formOptions = menuCategories.map((category) => `<option value="${category}">${category}</option>`).join("");

  categorySelect.innerHTML = pickerOptions;
  mealCategorySelect.innerHTML = formOptions;
  syncFormCategory();
}

function syncFormCategory() {
  mealCategorySelect.value = currentCategory === ALL_CATEGORY ? menuCategories[0] : currentCategory;
}

function getActiveMenuItems() {
  if (currentCategory === ALL_CATEGORY) {
    return menuItems;
  }

  return menuItems.filter((item) => item.category === currentCategory);
}

function persistAndRender() {
  saveMenu();
  reconcileSelectedItem();
  drawWheel();
  renderMenu();
  renderCardPreview();
  updateSpinState();
}

function reconcileSelectedItem() {
  if (!selectedItemId) {
    return;
  }

  const activeItems = getActiveMenuItems();
  const isSelectedItemVisible = activeItems.some((item) => item.id === selectedItemId);

  if (!isSelectedItemVisible) {
    clearResult();
  }
}

function renderMenu() {
  const activeItems = getActiveMenuItems();

  itemCount.textContent = `${activeItems.length} 項`;

  if (activeItems.length === 0) {
    menuList.innerHTML = '<div class="empty-state">目前這個系列沒有餐點。新增餐點後，轉盤就會重新長出來。</div>';
    return;
  }

  menuList.innerHTML = activeItems
    .map(
      (item, index) => `
        <article class="menu-card${item.id === selectedItemId ? " is-selected" : ""}">
          <span class="menu-number">${index + 1}</span>
          <div class="menu-card-body">
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(formatItemDescription(item))}</p>
            <div class="menu-card-actions">
              <button class="small-button" type="button" data-action="edit" data-id="${item.id}">修改</button>
              <button class="small-button danger-button" type="button" data-action="delete" data-id="${item.id}">刪除</button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function drawWheel() {
  const activeItems = getActiveMenuItems();
  const size = canvas.width;
  const radius = size / 2;

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(radius, radius);

  if (activeItems.length === 0) {
    ctx.fillStyle = "#f0ede6";
    ctx.beginPath();
    ctx.arc(0, 0, radius - 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#70685d";
    ctx.font = "700 38px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("新增餐點", 0, -12);
    ctx.font = "500 24px sans-serif";
    ctx.fillText("轉盤就會出現", 0, 28);
    ctx.restore();
    renderWheelLabels();
    return;
  }

  const sliceAngle = (Math.PI * 2) / activeItems.length;

  activeItems.forEach((item, index) => {
    const startAngle = index * sliceAngle - Math.PI / 2;
    const endAngle = startAngle + sliceAngle;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius - 8, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = palette[index % palette.length];
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 250, 242, 0.9)";
    ctx.lineWidth = 5;
    ctx.stroke();

  });

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = "#fffaf2";
  ctx.fill();
  ctx.restore();
  renderWheelLabels();
}

function renderWheelLabels() {
  const activeItems = getActiveMenuItems();

  if (activeItems.length === 0) {
    wheelLabels.innerHTML = "";
    return;
  }

  const labelRadius = 42;
  const sliceAngle = (Math.PI * 2) / activeItems.length;
  const labelStep = activeItems.length > 80 ? 10 : activeItems.length > 48 ? 5 : activeItems.length > 32 ? 2 : 1;

  wheelLabels.innerHTML = activeItems
    .map((item, index) => {
      if (index % labelStep !== 0) {
        return "";
      }

      const angle = index * sliceAngle - Math.PI / 2 + sliceAngle / 2;
      const x = 50 + Math.cos(angle) * labelRadius;
      const y = 50 + Math.sin(angle) * labelRadius;

      return `<span class="wheel-label" style="left: ${x}%; top: ${y}%;">${index + 1}</span>`;
    })
    .join("");
}

function applyInterface() {
  const isCardInterface = currentInterface === "cards";

  wheelInterface.classList.toggle("hidden", isCardInterface);
  cardInterface.classList.toggle("hidden", !isCardInterface);
  resultPanel.classList.toggle("hidden", isCardInterface);
}

function renderCardPreview() {
  const activeItems = getActiveMenuItems();

  if (activeItems.length === 0) {
    cardNumber.textContent = "#";
    cardName.textContent = "尚無餐點";
    cardDescription.textContent = "新增餐點後就可以使用卡片抽選。";
    return;
  }

  const selectedIndex = activeItems.findIndex((item) => item.id === selectedItemId);

  if (selectedIndex >= 0) {
    renderCardItem(selectedIndex);
    return;
  }

  cardNumber.textContent = `${activeItems.length}`;
  cardName.textContent = "準備抽早餐";
  cardDescription.textContent = `目前範圍：${currentCategory}。卡片會快速輪播菜單，最後停在被抽中的餐點。`;
}

function renderCardItem(index) {
  const activeItems = getActiveMenuItems();
  const item = activeItems[index];

  if (!item) {
    renderCardPreview();
    return;
  }

  cardNumber.textContent = `${index + 1}`;
  cardName.textContent = item.name;
  cardDescription.textContent = formatItemDescription(item);
}

function showResult(index) {
  const activeItems = getActiveMenuItems();
  const selectedItem = activeItems[index];

  if (!selectedItem) {
    clearResult();
    return;
  }

  selectedItemId = selectedItem.id;
  resultName.textContent = `#${index + 1} ${selectedItem.name}`;
  resultDescription.textContent = formatItemDescription(selectedItem);
  renderMenu();
  renderCardItem(index);
}

function clearResult() {
  selectedItemId = "";
  resultName.textContent = "還沒決定";
  resultDescription.textContent = "按下開始轉，讓早餐命運幫你做一個小小決定。";
}

function formatItemDescription(item) {
  if (item.description.includes(item.category)) {
    return item.description;
  }

  return `${item.category}｜${item.description}`;
}

function enterEditMode(item) {
  itemIdInput.value = item.id;
  mealNameInput.value = item.name;
  mealCategorySelect.value = item.category;
  mealDescriptionInput.value = item.description;
  saveButton.textContent = "儲存修改";
  cancelEditButton.classList.remove("hidden");
  mealNameInput.focus();
}

function exitEditMode() {
  itemIdInput.value = "";
  menuForm.reset();
  syncFormCategory();
  saveButton.textContent = "新增餐點";
  cancelEditButton.classList.add("hidden");
}

function updateSpinState() {
  const activeItems = getActiveMenuItems();

  spinButton.disabled = activeItems.length === 0 || isSpinning;
  cardSpinButton.disabled = activeItems.length === 0 || isSpinning;

  if (activeItems.length === 0) {
    spinButton.textContent = "無法轉動";
    cardSpinButton.textContent = "無法抽選";
  } else if (isSpinning) {
    return;
  } else if (!isSpinning && resultName.textContent === "還沒決定") {
    spinButton.textContent = "開始轉";
    cardSpinButton.textContent = "開始抽";
  } else {
    spinButton.textContent = "再轉一次";
    cardSpinButton.textContent = "再抽一次";
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[char];
  });
}
