// GitHub 远程规则版。四份名单每10分钟自动更新，也支持手动刷新。
// 仓库首次上传使用 main 分支。若实际分支不同，修改下面的 branch。
const repository = {
  owner: 'tingyudeshengyin',
  name: 'ziyong147258369',
  branch: 'main',
};
const refreshSeconds = 600; // 每10分钟自动更新，也可随时手动刷新。
// 首次成功下载前的备用规则，远程名单加载成功后由远程内容接管。
const initialRules = {
  "websites": [
    "+.microsoft.com",
    "+.apps.apple.com",
    "+.itunes.apple.com",
    "+.blobstore.apple.com",
    "+.t.co",
    "+.x.com",
    "+.twimg.com",
    "+.fb.me",
    "+.fbcdn.net",
    "+.youtu.be",
    "+.ytimg.com",
    "+.gstatic.com",
    "+.ggpht.com",
    "+.googlevideo.com",
    "+.v2ex.com",
    "+.medium.com",
    "+.reddit.com",
    "+.redd.it",
    "+.imgur.com",
    "+.pixiv.net",
    "+.nytimes.com",
    "+.nyt.com",
    "+.bbc.com",
    "+.bbc.co.uk",
    "+.steamcommunity.com",
    "+.twitch.tv",
    "+.vimeo.com",
    "+.tumblr.com",
    "+.linkedin.com",
    "+.licdn.com",
    "+.mega.nz",
    "+.archive.org",
    "+.wikimedia.org",
    "+.soundcloud.com",
    "+.google.com",
    "+.gmail.com",
    "+.youtube.com",
    "+.facebook.com",
    "+.twitter.com",
    "+.instagram.com",
    "+.whatsapp.com",
    "+.telegram.org",
    "+.github.com",
    "+.blogspot.com",
    "+.blogger.com",
    "+.dropbox.com",
    "+.wikipedia.org",
    "+.pinterest.com",
    "+.discord.com",
    "+.openai.com",
    "+.chatgpt.com",
    "+.anthropic.com",
    "+.claude.ai",
    "+.netflix.com",
    "+.spotify.com",
    "+.amazon.com"
  ],
  "applications": [
    "PROCESS-NAME,ChatGPT.exe",
    "PROCESS-NAME,Codex.exe"
  ],
  "fakeIp": [
    "dns.msftncsi.com",
    "www.msftncsi.com",
    "www.msftconnecttest.com",
    "ai.fanke2026.xyz",
    "taitanai.cc",
    "sorryios.net"
  ],
  "keywords": [
    "DOMAIN-KEYWORD,google",
    "DOMAIN-KEYWORD,gmail",
    "DOMAIN-KEYWORD,youtube",
    "DOMAIN-KEYWORD,facebook",
    "DOMAIN-KEYWORD,twitter",
    "DOMAIN-KEYWORD,instagram",
    "DOMAIN-KEYWORD,whatsapp",
    "DOMAIN-KEYWORD,telegram",
    "DOMAIN-KEYWORD,github",
    "DOMAIN-KEYWORD,blogspot",
    "DOMAIN-KEYWORD,dropbox",
    "DOMAIN-KEYWORD,wikipedia",
    "DOMAIN-KEYWORD,pinterest",
    "DOMAIN-KEYWORD,discord",
    "DOMAIN-KEYWORD,openai",
    "DOMAIN-KEYWORD,anthropic",
    "DOMAIN-KEYWORD,netflix",
    "DOMAIN-KEYWORD,spotify",
    "DOMAIN-KEYWORD,amazon"
  ]
};

const main = (config) => {

  const nodes = Array.isArray(config.proxies) ? config.proxies : [];

  const names = nodes.filter((node) => node && node.name).map((node) => node.name);

  if (names.length === 0) {

    throw new Error('订阅中没有内嵌节点。本脚本需要含 proxies 节点列表的订阅。');

  }

  const regionPatterns = [

    ['香港', /香港|Hong\s*Kong|\bHK\b|\bHKG\b|🇭🇰/i],

    ['台湾', /台湾|台\u7063|Taiwan|Taipei|\bTW\b|\bTPE\b|🇹🇼/i],

    ['日本', /日本|Japan|Tokyo|Osaka|\bJP\b|\bNRT\b|\bHND\b|🇯🇵/i],

    ['新加坡', /新加坡|Singapore|\bSG\b|\bSIN\b|🇸🇬/i],

    ['韩国', /韩国|\u97d3\u570b|Korea|Seoul|\bKR\b|\bICN\b|🇰🇷/i],

    ['美国', /美国|美\u570b|United\s*States|America|Los\s*Angeles|\bUS\b|\bUSA\b|\bLAX\b|🇺🇸/i],

    ['加拿大', /加拿大|Canada|Toronto|Vancouver|🇨🇦/i],

    ['英国', /英国|英\u570b|United\s*Kingdom|London|\bUK\b|\bGB\b|🇬🇧/i],

    ['德国', /德国|德\u570b|Germany|Frankfurt|\bDE\b|🇩🇪/i],

    ['法国', /法国|法\u570b|France|Paris|\bFR\b|🇫🇷/i],

    ['澳大利亚', /澳大利亚|澳洲|Australia|Sydney|\bAU\b|🇦🇺/i],

    ['其他地区', /./],

  ];

  const buckets = {};

  regionPatterns.forEach(([region]) => { buckets[region] = []; });

  names.forEach((name) => {

    const match = regionPatterns.find(([, pattern]) => pattern.test(name));

    buckets[match[0]].push(name);

  });

  // 新加坡排在前面，与用户原来使用的新加坡路线衔接。

  const regions = regionPatterns.map(([region]) => region)

    .filter((region) => buckets[region].length > 0);

  if (regions.includes('新加坡')) {

    regions.splice(regions.indexOf('新加坡'), 1);

    regions.unshift('新加坡');

  }

  const groupNames = ['代理出口'].concat(regions);

  if (groupNames.some((name) => names.includes(name))) {

    throw new Error('节点名与地区组或“代理出口”重名，请先修改节点名。');

  }

  // 删除旧策略组前检查节点中显式引用的组，避免留下失效引用。

  const groupDependencies = nodes.map((node) => node && node['dialer-proxy'])

    .filter((name) => name && !names.includes(name) && name !== 'DIRECT');

  if (groupDependencies.length > 0) {

    throw new Error('节点存在 dialer-proxy 策略组依赖，需要先适配该订阅。');

  }

  config.mode = 'rule';

  config.profile = Object.assign({}, config.profile, { 'store-selected': true });

  config['find-process-mode'] = 'always';

  config['proxy-groups'] = [{

    name: '代理出口',

    type: 'select',

    proxies: regions,

  }].concat(regions.map((region) => ({

    name: region,

    type: 'select',

    proxies: buckets[region],

  })));

  const rawBase = 'https://raw.githubusercontent.com/' + repository.owner + '/' +
    repository.name + '/' + repository.branch + '/';
  const remoteProvider = (filename, behavior, fallback) => ({
    type: 'http',
    behavior,
    format: 'text',
    url: rawBase + filename,
    path: './rule-cache/' + filename,
    interval: refreshSeconds,
    proxy: '代理出口',
    payload: fallback.slice(),
  });
  config['rule-providers'] = {
    '自定义代理域名': remoteProvider('proxy-domains.txt', 'domain', initialRules.websites),
    '自定义代理关键词': remoteProvider('proxy-keywords.txt', 'classical', initialRules.keywords),
    '自定义代理应用': remoteProvider('proxy-apps.txt', 'classical', initialRules.applications),
    '自定义FakeIP过滤': remoteProvider('fake-ip-filter.txt', 'domain', initialRules.fakeIp),
  };
  config.rules = [
    'RULE-SET,自定义代理域名,代理出口',
    'RULE-SET,自定义代理关键词,代理出口',
    'RULE-SET,自定义代理应用,代理出口',
    'MATCH,DIRECT',
  ];
  config.dns = Object.assign({}, config.dns, {
    'fake-ip-filter-mode': 'blacklist',
    'fake-ip-filter': ['rule-set:自定义FakeIP过滤'],
  });
  return config;
};
