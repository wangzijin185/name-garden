export type Gender = "female" | "male" | "neutral";
export type QuizInput = {
  chineseName: string;
  gender: Gender;
  mbti: string;
  zodiac: string;
  traits: string[];
  styles: string[];
  usage: string;
  relation: string;
  plant: number;
  temperament: number;
  scene: number;
};

export const choices: Record<Gender, { plants: string[]; temperaments: string[]; scenes: string[] }> = {
  female: {
    plants: ["玉兰 · 温柔而坚定", "鸢尾 · 敏锐而浪漫", "月桂 · 沉静而骄傲", "野玫瑰 · 自由而鲜明"],
    temperaments: ["从容坚定", "灵动好奇", "自由鲜明", "细腻而有创造力"],
    scenes: ["雨后的玻璃温室", "黄昏的海岸长廊", "藏着旧信的书房", "星光下的露台"],
  },
  male: {
    plants: ["雪松 · 沉稳有力量", "竹 · 清朗有韧性", "银杏 · 温厚有故事", "苔藓 · 安静而独特"],
    temperaments: ["沉静可靠", "机敏风趣", "自由不羁", "敏感而有创造力"],
    scenes: ["雨夜旧书房", "海岸灯塔", "远行列车", "星光天文台"],
  },
  neutral: {
    plants: ["银杏 · 时间的信使", "蕨 · 自由生长", "橄榄树 · 平和坚定", "苔藓 · 安静丰盈"],
    temperaments: ["沉静", "明亮", "自由", "深邃"],
    scenes: ["雾中的植物园", "海边的白色建筑", "深夜图书馆", "驶向远方的列车"],
  },
};

type Name = { name: string; ipa: string; zh: string; origin: string; meaning: string; sourceUrl?: string };
const n = (name: string, ipa: string, zh: string, origin: string, meaning: string, slug?: string): Name => ({
  name, ipa, zh, origin, meaning, sourceUrl: slug ? `https://www.behindthename.com/name/${slug}` : undefined,
});

export const names: Record<Gender, Name[]> = {
  female: [
    n("Elowen", "/ˈɛləwɛn/", "艾洛温", "康沃尔语名字，意为榆树。", "像一棵向光生长的树，柔和的外表下藏着不易折断的力量。", "elowen"),
    n("Aurelia", "/ɔːˈriːliə/", "奥蕾莉娅", "拉丁语 Aurelius 的女性形式，与金色有关。", "光并不总要耀眼；她更像黄昏落在旧书页上的一线金色。", "aurelia"),
    n("Ianthe", "/aɪˈænθi/", "艾安西", "源自希腊语，意为紫罗兰花。", "这个名字带着花的颜色，也带着懂得在风里保持自己姿态的勇气。", "ianthe"),
    n("Selene", "/səˈliːni/", "塞勒涅", "希腊神话中的月亮女神之名。", "月色不是远离世界，而是在喧闹之间，为自己保留一片明亮的安静。", "selene"),
    n("Seren", "/ˈsɛrɛn/", "瑟伦", "威尔士语名字，意为星星。", "短短两个音节，像夜里第一颗被发现的星，有轻盈而坚定的光。", "seren"),
    n("Odette", "/oʊˈdɛt/", "奥黛特", "法语名字，源自 Oda 一类古日耳曼名字。", "有古典舞步般的节奏，也有一点不肯被写好的剧情束缚的俏皮。", "odette"),
    n("Linnea", "/lɪˈneɪə/", "林妮娅", "北欧植物名，纪念植物学家林奈。", "像森林边缘的一朵小花，温柔而有自己的学问与秩序。", "linnea"),
    n("Eira", "/ˈeɪrə/", "艾拉", "威尔士语名字，意为雪。", "干净清澈的声音里，有雪落下时世界忽然变得辽阔的感觉。", "eira-1"),
    n("Iris", "/ˈaɪrɪs/", "艾瑞丝", "希腊语中的彩虹，也是鸢尾花的英文名。", "把雨后的颜色藏进名字里，带着好奇心穿过每一段天气。", "iris"),
    n("Daphne", "/ˈdæfni/", "达芙妮", "希腊语名字，意为月桂。", "月桂叶细而挺拔，像她在温柔与独立之间找到的平衡。", "daphne"),
    n("Viola", "/vaɪˈoʊlə/", "薇奥拉", "拉丁语中的紫罗兰，也是一种弦乐器名。", "花与琴弦相遇，留下微微颤动的诗意和不急于说出的心事。", "viola"),
    n("Clara", "/ˈklærə/", "克拉拉", "源自拉丁语 clarus，意为清澈、明亮。", "她的明亮有清晨窗子的质地，让复杂的事物也慢慢显出轮廓。", "clara"),
    n("Freya", "/ˈfreɪə/", "弗蕾娅", "北欧神话中女神的名字，古诺尔斯语有‘女士’之意。", "优雅不是谨小慎微，而是能把柔软和勇敢穿在同一身衣裳上。", "freya"),
    n("Thea", "/ˈθiːə/", "西娅", "希腊语名字，意为女神。", "名字轻巧，却有一种走进房间便让空气安静下来的存在感。", "thea"),
    n("Flora", "/ˈflɔːrə/", "弗洛拉", "拉丁语花朵之名，也是罗马神话中的花神。", "她不只属于春天，更懂得让不同季节都生出新的枝叶。", "flora"),
    n("Celeste", "/səˈlɛst/", "塞莱斯特", "源自拉丁语 caelestis，意为天空的、天上的。", "像傍晚云层打开的一小片天，浪漫却有清晰的方向。", "celeste"),
  ],
  male: [
    n("Sylvan", "/ˈsɪlvən/", "西尔文", "源自拉丁语 silva，意为森林。", "像树影在午后铺开的深绿，安静、可靠，又给远行留着路。", "sylvan"),
    n("Ambrose", "/ˈæmbroʊz/", "安布罗斯", "源自希腊语，意为不朽。", "古典的名字里有温和的锋芒，仿佛旧书页里保存的一束光。", "ambrose"),
    n("Lucian", "/ˈluːʃən/", "卢西安", "经拉丁语 Lucianus 演变，与光有关。", "他的光不急着照亮所有地方，只在需要时把方向说清楚。", "lucian"),
    n("Peregrine", "/ˈpɛrəɡrɪn/", "佩雷格林", "源自拉丁语 peregrinus，意为旅行者。", "属于地图边缘和列车窗边的人，心里始终保存着出发的能力。", "peregrine"),
    n("Aurelian", "/ɔːˈriːliən/", "奥瑞利安", "来自拉丁语 Aurelius，与金色相关。", "像黄昏给建筑镶的一道细金边，克制却让人难忘。", "aurelian"),
    n("Florian", "/ˈflɔːriən/", "弗洛里安", "源自拉丁语 Florus，与花开有关。", "这个名字有自然的生机，也有绅士把幽默藏进袖口的轻巧。", "florian"),
    n("Leander", "/liˈændər/", "利安德", "希腊语名字，常解作狮子与人。", "柔和的音节里藏着勇气，适合愿意为热爱之事渡海的人。", "leander"),
    n("Evander", "/ɪˈvændər/", "伊万德", "希腊语名字，意为善良的男子。", "有故事感，却不沉重；像旅人带回的地图和一颗坦荡的心。", "evander-1"),
    n("Alaric", "/ˈælərɪk/", "阿拉里克", "源自哥特语，意为统领一切。", "他有自己清楚的边界，力量来自判断，而不是喧哗。", "alaric"),
    n("Emrys", "/ˈɛm.rɪs/", "埃姆里斯", "威尔士语中 Ambrose 的形式。", "像山雾中露出的古老城墙，神秘，却令人愿意靠近。", "emrys"),
    n("Soren", "/ˈsɔːrən/", "索伦", "英语中常用的北欧名字 Søren 的拼写形式。", "简洁而清朗，像冬日海岸上一句诚实又温暖的话。", "soren"),
    n("Orion", "/oʊˈraɪən/", "奥里安", "希腊神话中猎人的名字，也是星座名。", "他抬头看星，也记得脚下的路；浪漫有着行动的轮廓。", "orion"),
    n("Dorian", "/ˈdɔːriən/", "多里安", "古希腊族群与文学传统中的名字。", "带着复古而利落的音色，仿佛一张线条漂亮的旧唱片封套。", "dorian"),
    n("Lysander", "/laɪˈsændər/", "莱桑德", "希腊语名字，由‘释放’与‘男子’的词根构成。", "自由对他而言是一种温柔的决心，而非随意的漂流。", "lysander"),
    n("Zephyr", "/ˈzɛfər/", "泽菲尔", "希腊语中的西风之名。", "有风的速度，也有春天的轻盈，适合不愿活成固定形状的人。", "zephyr"),
    n("Bastian", "/ˈbæstiən/", "巴斯蒂安", "Sebastian 的短形式。", "利落亲近，像懂得欣赏艺术，也愿意卷起袖子完成事情的人。", "bastian"),
  ],
  neutral: [
    n("Rowan", "/ˈroʊən/", "罗文", "与花楸树相关，也见于爱尔兰名字传统。", "叶子在季节里转色，名字却始终保持一种从容的生命力。", "rowan"),
    n("Linden", "/ˈlɪndən/", "林登", "源自菩提树的英文名称与相关姓氏。", "像一条树荫下的路，温和、有分寸，也通向更远的地方。", "linden"),
    n("Sage", "/seɪdʒ/", "赛奇", "英语词名，可指鼠尾草，也有智慧之意。", "草木的清香和思考的锋芒在这里相遇，轻而不浅。", "sage"),
    n("Aster", "/ˈæstər/", "阿斯特", "希腊语中与星有关，也是翠菊的英文名。", "花朵与星光共享一个名字，仿佛地面和天空悄悄互相照应。", "aster"),
    n("Vesper", "/ˈvɛspər/", "维斯珀", "源自拉丁语晚间之意，也指昏星。", "适合那些在暮色里更清醒的人，静静守住自己的节奏。", "vesper"),
    n("River", "/ˈrɪvər/", "里弗", "英语自然词名，意为河流。", "没有固定形状，却一直有方向；温柔的水也能穿过石头。", "river"),
    n("Briar", "/ˈbraɪər/", "布莱尔", "英语自然词名，意为多刺的灌木。", "名字里既有花，也有保护花的刺，柔软与界限恰好共存。", "briar"),
    n("Hollis", "/ˈhɑːlɪs/", "霍利斯", "源自与冬青树相关的英语姓氏。", "像冬日仍然鲜绿的枝叶，把坚持过成一件安静的事。", "hollis"),
    n("Ash", "/æʃ/", "阿什", "英语自然词名，意为白蜡树。", "短促而明快，像一笔准确的线条，留有足够的想象空间。", "ash"),
    n("Wren", "/rɛn/", "伦", "英语自然词名，意为鹪鹩。", "小小的鸟拥有很大的歌声，轻盈也可以有鲜明的存在感。", "wren"),
    n("Winter", "/ˈwɪntər/", "温特", "英语季节词名，意为冬天。", "在宁静和清澈之间，藏着等待春天到来的耐心。", "winter"),
    n("Robin", "/ˈrɑːbɪn/", "罗宾", "英语中既是鸟名，也是 Robert 的昵称。", "有亲切的声响和自由的翅膀，走到哪里都带着一点朝气。", "robin"),
    n("Eden", "/ˈiːdən/", "伊登", "源自希伯来语，常与喜悦、乐园相连。", "不是遥远的理想国，而是懂得在生活里发现自己的花园。", "eden"),
    n("Kit", "/kɪt/", "基特", "常作 Christopher 或 Katherine 的昵称。", "短小、灵动，像口袋里一张随时可以出发的车票。", "kit"),
    n("Sky", "/skaɪ/", "斯凯", "英语自然词名，意为天空。", "空阔却不空白，能容纳晴雨，也容纳不同的自己。", "sky"),
    n("Lane", "/leɪn/", "莱恩", "英语姓氏和词名，意为小路。", "没有规定终点的小路，恰好适合用好奇心决定方向。", "lane"),
  ],
};

export function validInput(x: unknown): x is QuizInput {
  if (!x || typeof x !== "object") return false;
  const v = x as Record<string, unknown>;
  return ["female", "male", "neutral"].includes(String(v.gender)) &&
    typeof v.chineseName === "string" && v.chineseName.length <= 30 &&
    typeof v.mbti === "string" && v.mbti.length <= 20 && typeof v.zodiac === "string" && v.zodiac.length <= 20 &&
    Array.isArray(v.traits) && v.traits.length <= 2 && v.traits.every(x => typeof x === "string" && x.length <= 20) &&
    Array.isArray(v.styles) && v.styles.length <= 2 && v.styles.every(x => typeof x === "string" && x.length <= 20) &&
    typeof v.usage === "string" && v.usage.length <= 30 && typeof v.relation === "string" && v.relation.length <= 30 &&
    [v.plant, v.temperament, v.scene].every(a => Number.isInteger(a) && Number(a) >= 0 && Number(a) < 4);
}

export function createResult(input: QuizInput) {
  const { gender, plant, temperament, scene } = input;
  const details = `${input.chineseName}|${input.mbti}|${input.zodiac}|${input.traits.join(",")}|${input.styles.join(",")}|${input.usage}|${input.relation}`;
  const extra = [...details].reduce((total, letter) => (total * 31 + letter.codePointAt(0)!) >>> 0, 0);
  const index = (plant * 13 + temperament * 7 + scene * 11 + extra) % names[gender].length;
  const name = names[gender][index];
  const c = choices[gender];
  const plantName = c.plants[plant].split(" · ")[0];
  const sceneName = c.scenes[scene];
  const temperamentName = c.temperaments[temperament];
  return {
    input, name, image: `/art/${({
      female: ["feminine-light", "female-coast", "female-library", "female-stars"],
      male: ["masculine-light", "male-lighthouse", "male-train", "male-observatory"],
      neutral: ["neutral-light", "neutral-coast", "neutral-library", "neutral-train"],
    } as const)[gender][scene]}.webp`,
    palette: ["mist", "sage", "rose", "blue"][scene],
    subtitle: `${plantName}与${sceneName}之间的名字`,
    originEssay: `关于 ${name.name} 的名字资料写道：${name.origin}它的字形和声音都带着一段可被慢慢读出的旅程。${name.meaning}这不是要把你固定成某一种形象，而是给你一个可以带着走、也可以继续生长的名字。`,
    analysis: `${input.chineseName ? `${input.chineseName}，` : ""}你选择了${plantName}，也选择了“${temperamentName}”的自己。${sceneName}是你愿意停留的画面：其中有你欣赏的秩序、自由与温度。${name.name}的声音与这些选择相遇，既保留一点小众的陌生感，也足够自然地融入日常。${input.styles.length ? `你偏爱的${input.styles.join("、")}气质，` : ""}${input.usage ? `让它在${input.usage}这个场景中，` : "让它在你的生活中，"}像一枚轻巧而鲜明的签名。`,
  };
}
