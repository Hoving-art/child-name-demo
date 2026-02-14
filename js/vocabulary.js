// Scene vocabulary library for the Children's Literacy Newsletter Generation System

const VOCABULARY = {
  // 超市
  supermarket: {
    theme: "超市",
    titles: ["走进超市", "快乐购物", "超市探险记"],
    vocabulary: {
      core: [
        { hanzi: "收银员", pinyin: "shōu yín yuán" },
        { hanzi: "货架", pinyin: "huò jià" },
        { hanzi: "购物车", pinyin: "gòu wù chē" },
        { hanzi: "收银台", pinyin: "shōu yín tái" },
        { hanzi: "导购员", pinyin: "dǎo gòu yuán" }
      ],
      items: [
        { hanzi: "苹果", pinyin: "píng guǒ" },
        { hanzi: "牛奶", pinyin: "niú nǎi" },
        { hanzi: "面包", pinyin: "miàn bāo" },
        { hanzi: "鸡蛋", pinyin: "jī dàn" },
        { hanzi: "蔬菜", pinyin: "shū cài" },
        { hanzi: "水果", pinyin: "shuǐ guǒ" },
        { hanzi: "玩具", pinyin: "wán jù" },
        { hanzi: "牙膏", pinyin: "yá gāo" },
        { hanzi: "毛巾", pinyin: "máo jīn" }
      ],
      environment: [
        { hanzi: "出口", pinyin: "chū kǒu" },
        { hanzi: "入口", pinyin: "rù kǒu" },
        { hanzi: "灯", pinyin: "dēng" },
        { hanzi: "墙", pinyin: "qiáng" },
        { hanzi: "标价牌", pinyin: "biāo jià pái" },
        { hanzi: "手推车", pinyin: "shǒu tuī chē" }
      ]
    }
  },

  // 医院
  hospital: {
    theme: "医院",
    titles: ["快乐医院", "健康小卫士", "我的身体"],
    vocabulary: {
      core: [
        { hanzi: "医生", pinyin: "yī shēng" },
        { hanzi: "护士", pinyin: "hù shi" },
        { hanzi: "医院", pinyin: "yī yuàn" },
        { hanzi: "救护车", pinyin: "jiù hù chē" }
      ],
      items: [
        { hanzi: "听诊器", pinyin: "tīng zhěn qì" },
        { hanzi: "体温计", pinyin: "tǐ wēn jì" },
        { hanzi: "药", pinyin: "yào" },
        { hanzi: "绷带", pinyin: "bēng dài" },
        { hanzi: "口罩", pinyin: "kǒu zhào" },
        { hanzi: "针", pinyin: "zhēn" },
        { hanzi: "床", pinyin: "chuáng" },
        { hanzi: "病历", pinyin: "bìng lì" }
      ],
      environment: [
        { hanzi: "挂号处", pinyin: "guà hào chù" },
        { hanzi: "药房", pinyin: "yào fáng" },
        { hanzi: "急诊", pinyin: "jí zhěn" },
        { hanzi: "候诊室", pinyin: "hòu zhěn shì" },
        { hanzi: "十字", pinyin: "shí zì" }
      ]
    }
  },

  // 公园
  park: {
    theme: "公园",
    titles: ["美丽的公园", "公园探险记", "快乐的公园"],
    vocabulary: {
      core: [
        { hanzi: "公园", pinyin: "gōng yuán" },
        { hanzi: "草地", pinyin: "cǎo dì" },
        { hanzi: "花", pinyin: "huā" },
        { hanzi: "树", pinyin: "shù" },
        { hanzi: "小路", pinyin: "xiǎo lù" }
      ],
      items: [
        { hanzi: "滑梯", pinyin: "huá tī" },
        { hanzi: "秋千", pinyin: "qiū qiān" },
        { hanzi: "跷跷板", pinyin: "qiāo qiāo bǎn" },
        { hanzi: "球", pinyin: "qiú" },
        { hanzi: "风筝", pinyin: "fēng zheng" },
        { hanzi: "自行车", pinyin: "zì xíng chē" },
        { hanzi: "小鸟", pinyin: "xiǎo niǎo" },
        { hanzi: "蝴蝶", pinyin: "hú dié" }
      ],
      environment: [
        { hanzi: "长椅", pinyin: "cháng yǐ" },
        { hanzi: "喷泉", pinyin: "pēn quán" },
        { hanzi: "凉亭", pinyin: "liáng tíng" },
        { hanzi: "湖", pinyin: "hú" },
        { hanzi: "桥", pinyin: "qiáo" }
      ]
    }
  },

  // 学校
  school: {
    theme: "学校",
    titles: ["快乐校园", "学校真有趣", "我的学校"],
    vocabulary: {
      core: [
        { hanzi: "学校", pinyin: "xué xiào" },
        { hanzi: "老师", pinyin: "lǎo shī" },
        { hanzi: "学生", pinyin: "xué shēng" },
        { hanzi: "教室", pinyin: "jiào shì" },
        { hanzi: "黑板", pinyin: "hēi bǎn" }
      ],
      items: [
        { hanzi: "书包", pinyin: "shū bāo" },
        { hanzi: "铅笔", pinyin: "qiān bǐ" },
        { hanzi: "橡皮", pinyin: "xiàng pí" },
        { hanzi: "课本", pinyin: "kè běn" },
        { hanzi: "尺子", pinyin: "chǐ zi" },
        { hanzi: "课桌", pinyin: "kè zhuō" },
        { hanzi: "椅子", pinyin: "yǐ zi" },
        { hanzi: "画笔", pinyin: "huà bǐ" }
      ],
      environment: [
        { hanzi: "操场", pinyin: "cāo chǎng" },
        { hanzi: "图书馆", pinyin: "tú shū guǎn" },
        { hanzi: "走廊", pinyin: "zǒu láng" },
        { hanzi: "校门", pinyin: "xiào mén" },
        { hanzi: "校车", pinyin: "xiào chē" }
      ]
    }
  },

  // 动物园
  zoo: {
    theme: "动物园",
    titles: ["动物园之旅", "可爱的动物", "动物朋友"],
    vocabulary: {
      core: [
        { hanzi: "动物园", pinyin: "dòng wù yuán" },
        { hanzi: "熊猫", pinyin: "xióng māo" },
        { hanzi: "老虎", pinyin: "lǎo hǔ" },
        { hanzi: "狮子", pinyin: "shī zi" },
        { hanzi: "大象", pinyin: "dà xiàng" }
      ],
      items: [
        { hanzi: "猴子", pinyin: "hóu zi" },
        { hanzi: "长颈鹿", pinyin: "cháng jǐng lù" },
        { hanzi: "斑马", pinyin: "bān mǎ" },
        { hanzi: "孔雀", pinyin: "kǒng què" },
        { hanzi: "鹦鹉", pinyin: "yīng wǔ" },
        { hanzi: "河马", pinyin: "hé mǎ" },
        { hanzi: "袋鼠", pinyin: "dài shǔ" },
        { hanzi: "兔子", pinyin: "tù zi" }
      ],
      environment: [
        { hanzi: "笼子", pinyin: "lóng zi" },
        { hanzi: "池塘", pinyin: "chí táng" },
        { hanzi: "石头", pinyin: "shí tou" },
        { hanzi: "树洞", pinyin: "shù dòng" },
        { hanzi: "导游牌", pinyin: "dǎo yóu pái" }
      ]
    }
  },

  // 餐厅
  restaurant: {
    theme: "餐厅",
    titles: ["快乐餐厅", "美食之旅", "我爱吃饭"],
    vocabulary: {
      core: [
        { hanzi: "餐厅", pinyin: "cān tīng" },
        { hanzi: "厨师", pinyin: "chú shī" },
        { hanzi: "服务员", pinyin: "fú wù yuán" },
        { hanzi: "菜单", pinyin: "cài dān" }
      ],
      items: [
        { hanzi: "米饭", pinyin: "mǐ fàn" },
        { hanzi: "面条", pinyin: "miàn tiáo" },
        { hanzi: "饺子", pinyin: "jiǎo zi" },
        { hanzi: "汤", pinyin: "tāng" },
        { hanzi: "筷子", pinyin: "kuài zi" },
        { hanzi: "勺子", pinyin: "sháo zi" },
        { hanzi: "杯子", pinyin: "bēi zi" },
        { hanzi: "盘子", pinyin: "pán zi" }
      ],
      environment: [
        { hanzi: "桌子", pinyin: "zhuō zi" },
        { hanzi: "椅子", pinyin: "yǐ zi" },
        { hanzi: "厨房", pinyin: "chú fáng" },
        { hanzi: "门", pinyin: "mén" },
        { hanzi: "窗户", pinyin: "chuāng hu" }
      ]
    }
  },

  // 交通
  traffic: {
    theme: "交通",
    titles: ["交通安全", "我的出行", "交通工具"],
    vocabulary: {
      core: [
        { hanzi: "红绿灯", pinyin: "hóng lǜ dēng" },
        { hanzi: "斑马线", pinyin: "bān mǎ xiàn" },
        { hanzi: "警察", pinyin: "jǐng chá" },
        { hanzi: "路", pinyin: "lù" }
      ],
      items: [
        { hanzi: "汽车", pinyin: "qì chē" },
        { hanzi: "公交车", pinyin: "gōng jiāo chē" },
        { hanzi: "自行车", pinyin: "zì xíng chē" },
        { hanzi: "地铁", pinyin: "dì tiě" },
        { hanzi: "火车", pinyin: "huǒ chē" },
        { hanzi: "飞机", pinyin: "fēi jī" },
        { hanzi: "船", pinyin: "chuán" },
        { hanzi: "摩托车", pinyin: "mó tuō chē" }
      ],
      environment: [
        { hanzi: "站牌", pinyin: "zhàn pái" },
        { hanzi: "车站", pinyin: "chē zhàn" },
        { hanzi: "路口", pinyin: "lù kǒu" },
        { hanzi: "天桥", pinyin: "tiān qiáo" },
        { hanzi: "护栏", pinyin: "hù lán" }
      ]
    }
  }
};

// Get scene data by key
function getSceneData(sceneKey) {
  return VOCABULARY[sceneKey] || null;
}

// Get all scene options for dropdown
function getSceneOptions() {
  return Object.keys(VOCABULARY).map(key => ({
    value: key,
    label: VOCABULARY[key].theme
  }));
}

// Get suggested titles for a scene
function getSceneTitles(sceneKey) {
  const scene = getSceneData(sceneKey);
  return scene ? scene.titles : [];
}
