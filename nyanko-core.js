const WORKER_URL = "https://" + "nyanko-api.mafe922.workers.dev";


const TITLES_LIST = [
  { id: 't1', name: '⚔️ 新米の冒険者', cost: 1, color: '#607d8b', desc: '管理者から祝福を受けた証', adminOnly: false },
  { id: 't2', name: '🔥 歴戦の猛者', cost: 3, color: '#e65100', desc: '数々の戦場を駆け抜けた戦士', adminOnly: false },
  { id: 't3', name: '🌟 選ばれし勇者', cost: 5, color: '#f57f17', desc: '光の加護を授かりし英雄', adminOnly: false },
  { id: 't4', name: '⚡ 疾風迅雷の覇者', cost: 10, color: '#0277bd', desc: '神速の一撃で敵を討つ者', adminOnly: false },
  { id: 't5', name: '👑 天空の守護神', cost: 20, color: '#6a1b9a', desc: '天界より降臨せし絶対王者', adminOnly: false },
  { id: 't6', name: '🌌 創世のにゃんこ神', cost: 50, color: '#ad1457', desc: 'すべてを統べる伝説の最高神', adminOnly: false },
  { id: 'a1', name: '🔨 創造神の右腕', cost: 0, color: '#d50000', desc: '【管理者限定】開発者から特別な信頼を得た証', adminOnly: true },
  { id: 'a2', name: '🏆 大会チャンピオン', cost: 0, color: '#ff6f00', desc: '【管理者限定】公式イベント・大会制覇の栄誉', adminOnly: true },
  { id: 'a3', name: '💎 選ばれし特級VIP', cost: 0, color: '#00838f', desc: '【管理者限定】管理者認定の超レアプレイヤー', adminOnly: true }
];

function getAllChars() {
  const chars = [];
  const baseNames = ['ネコ', 'タンクネコ', 'バトルネコ', 'キモネコ', 'ウシネコ', 'トリネコ', 'フィッシュネコ', 'トカゲネコ', '巨神ネコ', 'もねこ'];
  const evo2BaseNames = ['ネコビルダー', 'ネコカベ', '勇者ネコ', '美脚ネコ', 'ネコキリン', 'ネコUFO', 'ネコクジラ', 'ネコドラゴン', 'ネコダラボッチ', 'スターもねこ'];
  const evo3BaseNames = ['ネコモヒカン', 'ゴムネコ', '暗黒ネコ', 'ムキあしネコ', 'ネコライオン', '天空のネコ', 'ネコ島', 'ネコキングドラゴン', 'ネコジャラミ', 'スーパースターもねこ'];

  const baseEmojis = ['🐱', '🛡️🐱', '⚔️🐱', '😼', '🐄🐱', '🕊️🐱', '🐟🐱', '🦎🐱', '🦍🐱', '😻'];
  const rareEmojis = ['😺', '😸', '😽', '🐈', '🐈‍⬛', '🙀', '😾', '🐯', '🦁', '🐆'];
  const eventNames = ['🎅サンタネコ', '🎍晴れ着ネコ', '🍫ショコラネコ', '🌸桜吹雪ネコ', '🎆花火師ネコ', '🎃ハロウィンネコ', '🐉昇竜ネコ', '🦄ユニコーンネコ', '🌟星屑の巫女ネコ', '🌈虹の伝説ネコ'];
  const eventEmojis = ['🎅🐱', '🎍🐱', '🍫🐱', '🌸🐱', '🎆🐱', '🎃🐱', '🐉🐱', '🦄🐱', '🌟🐱', '🌈🐱'];
  const xmasNames = ['🎄聖夜のサンタ神ねこ', '🦌トナカイ暴走ネコ', '⛄雪だるま重戦車ネコ', '🎁プレゼント爆弾ネコ', '🔔聖鐘の天使ネコ'];
  const xmasEmojis = ['🎄🐱', '🦌🐱', '⛄🐱', '🎁🐱', '🔔🐱'];
  const nyNames = ['🎍初日の出神ねこ', '⛩️大吉招きネコ', '🌅黄金の富士山ネコ', '🧨除夜の鐘ゴッドネコ', '🦁獅子舞ブレイクネコ'];
  const nyEmojis = ['🎍🐱', '⛩️🐱', '🌅🐱', '🧨🐱', '🦁🐱'];

  const legendNames = [
    '🌌創世竜ネコオメガ', '🌠時空神ネコクロノス', '⚡天雷帝ネコゼウス', '🔥冥界王ネコハデス', '🌟星界の女神ネコ',
    '❄️絶対零度ネコアブソリュート', '🌀虚空の覇者ネコヴォイド', '👑黄金聖騎士ネコアーサー', '☄️流星龍ネコバハムートEX', '🌙月詠の神姫ネコ',
    '☀️太陽神ネコラー', '🗡️魔剣士ネコジーク', '🪽熾天使ネコミカエル', '🐉神獣ネコリヴァイアサン', '♾️無限神ネコインフィニティ'
  ];
  const legendEmojis = ['🌌🐱', '🌠🐱', '⚡🦁', '🔥🐯', '🌟😻', '❄️🐱', '🌀😼', '👑⚔️', '☄️🐉', '🌙🐱', '☀️🦁', '🗡️🐱', '🪽🐱', '🐉🌊', '♾️👑'];
  const colors = ['#ffffff', '#e0e0e0', '#ffcdd2', '#bbdefb', '#c8e6c9', '#fff9c4', '#e1bee7', '#ffe0b2', '#b2dfdb', '#f8bbd0'];

  for (let i = 0; i < 245; i++) {
    let rarity = '基本', isAdminOnly = false, isEventLimited = false, isXmasLimited = false, isNewYearLimited = false, isLegend = false;
    let cost = 50 + (i % 10) * 25, hp = 100 + i * 15, atk = 20 + i * 4, speed = 1.5 + (i % 5) * 0.2;
    let emoji = baseEmojis[i % 10], size = 32, name = '', evo2Name = '', evo3Name = '', desc = '';

    if (i >= 230) {
      const lIdx = i - 230;
      rarity = '伝説レア'; isLegend = true;
      cost = 1800 + (lIdx % 5) * 200; hp = 12000 + lIdx * 900; atk = 2800 + lIdx * 220; speed = 3.2 + (lIdx % 3) * 0.3;
      emoji = legendEmojis[lIdx]; size = 56; name = legendNames[lIdx];
      evo2Name = '✨真・' + name; evo3Name = '🔥神化・' + name;
      desc = '【排出率0.1%・伝説レア】神話の力を宿した最強クラスのにゃんこ';
    } else if (i >= 225) {
      const nyIdx = i - 225;
      rarity = '年末年始限定'; isNewYearLimited = true;
      cost = 1200 + nyIdx * 100; hp = 7500 + nyIdx * 600; atk = 1500 + nyIdx * 120; speed = 3.0 + (nyIdx % 3) * 0.3;
      emoji = nyEmojis[nyIdx]; size = 52; name = nyNames[nyIdx];
      evo2Name = '✨真・' + name; evo3Name = '🔥極・' + name;
      desc = '【年末年始限定ガチャ専用】年末3日と年始3日だけ現れる祝祭の最高神にゃんこ';
    } else if (i >= 220) {
      const xIdx = i - 220;
      rarity = '聖夜限定'; isXmasLimited = true;
      cost = 1100 + xIdx * 100; hp = 6000 + xIdx * 500; atk = 1200 + xIdx * 100; speed = 2.8 + (xIdx % 3) * 0.3;
      emoji = xmasEmojis[xIdx]; size = 50; name = xmasNames[xIdx];
      evo2Name = '✨聖煌・' + name; evo3Name = '🔥奇跡・' + name;
      desc = '【24・25日限定ガチャ専用】聖なる夜にだけ降臨する奇跡のにゃんこ';
    } else if (i >= 210) {
      const evIdx = i - 210;
      rarity = '激レア'; isEventLimited = true;
      cost = 550 + (evIdx % 5) * 60; hp = 1400 + evIdx * 120; atk = 280 + evIdx * 25; speed = 2.3 + (evIdx % 3) * 0.25;
      emoji = eventEmojis[evIdx]; size = 42; name = eventNames[evIdx];
      evo2Name = '✨改・' + name; evo3Name = '🔥超絶・' + name;
      desc = '【期間限定ガチャ限定・激レア】排出率0.1%の超希少な季節にゃんこ';
    } else if (i >= 200) {
      rarity = '管理者限定'; isAdminOnly = true;
      cost = 100; hp = 99999; atk = 9999; speed = 4.0;
      emoji = '👑🐱'; size = 54; name = '👑神ねこ' + (i - 199);
      evo2Name = '✨創世神ねこ' + (i - 199); evo3Name = '🔥絶対神ねこ' + (i - 199);
      desc = '【管理者限定】神の領域に到達した究極にゃんこ';
    } else if (i >= 165) {
      rarity = '超激レア';
      cost = 800 + (i % 10) * 100; hp = 1500 + (i - 165) * 120; atk = 300 + (i - 165) * 25;
      emoji = (i % 2 === 0) ? '🦁' : '🐯'; size = 46;
      const lvTag = 'Lv.' + (Math.floor(i / 10) + 1);
      name = baseNames[i % 10] + lvTag; evo2Name = '✨' + evo2BaseNames[i % 10] + lvTag; evo3Name = '🔥' + evo3BaseNames[i % 10] + lvTag;
      desc = rarity + 'クラスの戦闘にゃんこ';
    } else if (i >= 100) {
      rarity = '激レア';
      cost = 350 + (i % 10) * 40; hp = 600 + (i - 100) * 30; atk = 100 + (i - 100) * 8;
      emoji = rareEmojis[(i + 5) % 10]; size = 38;
      const lvTag = 'Lv.' + (Math.floor(i / 10) + 1);
      name = baseNames[i % 10] + lvTag; evo2Name = '✨' + evo2BaseNames[i % 10] + lvTag; evo3Name = '🔥' + evo3BaseNames[i % 10] + lvTag;
      desc = rarity + 'クラスの戦闘にゃんこ';
    } else if (i >= 10) {
      rarity = 'レア';
      cost = 100 + (i % 10) * 20; hp = 200 + i * 10; atk = 35 + i * 3;
      emoji = rareEmojis[i % 10]; size = 34;
      const lvTag = 'Lv.' + (Math.floor(i / 10) + 1);
      name = baseNames[i % 10] + lvTag; evo2Name = '✨' + evo2BaseNames[i % 10] + lvTag; evo3Name = '🔥' + evo3BaseNames[i % 10] + lvTag;
      desc = rarity + 'クラスの戦闘にゃんこ';
    } else {
      name = baseNames[i]; evo2Name = '✨' + evo2BaseNames[i]; evo3Name = '🔥' + evo3BaseNames[i];
      desc = '基本クラスの戦闘にゃんこ';
    }

    let bgColor = colors[i % colors.length];
    if (isLegend) bgColor = '#f3e5f5';
    else if (isNewYearLimited) bgColor = '#fff59d';
    else if (isXmasLimited) bgColor = '#ffcdd2';
    else if (isEventLimited) bgColor = '#bbdefb';

    chars.push({
      id: i, name, evo2Name, evo3Name, rarity, cost, hp, atk, speed,
      color: bgColor, emoji, size, isAdminOnly, isEventLimited, isXmasLimited, isNewYearLimited, isLegend, desc
    });
  }
  return chars;
}

window.ALL_CHARS_DATA = getAllChars();
window.TITLES_DATA = TITLES_LIST;

(function() {
  function createRunner(successHandler, failureHandler) {
    return new Proxy({}, {
      get(_, actionName) {
        if (actionName === "withSuccessHandler") return (fn) => createRunner(fn, failureHandler);
        if (actionName === "withFailureHandler") return (fn) => createRunner(successHandler, fn);
        return async function(...args) {
          try {
            const res = await fetch(WORKER_URL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: actionName, args })
            });
            const data = await res.json();
            if (successHandler) successHandler(data);
          } catch (err) {
            if (failureHandler) failureHandler(err);
            else console.error("API通信エラー:", err);
          }
        };
      }
    });
  }
  window.google = window.google || {};
  window.google.script = window.google.script || {};
  window.google.script.run = createRunner(null, null);
})();
