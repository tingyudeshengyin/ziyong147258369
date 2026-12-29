# FlClash GitHub 远程规则

仓库为 `tingyudeshengyin/ziyong147258369`，使用 `main` 分支。四份名单每 10 分钟自动更新，也可在 FlClash 中手动刷新。下载使用“代理出口”选中的节点。

## 本次需要上传的文件

用本包的 `proxy-domains.txt` 和 `FlClash-GitHub.js` 替换 GitHub 根目录中的同名文件。已从此前按关键词补充的域名段删除 19 条重复项，保留 `+.blogger.com`、`+.chatgpt.com`、`+.claude.ai`，现有 37 条域名和 19 条关键词。以后新增关键词只需要编辑 GitHub 名单，保存提交后手动刷新，或等待自动更新。

## 四份名单

| 文件 | 内容格式 | 效果 |
| --- | --- | --- |
| proxy-domains.txt | `+.example.com` | 该域名及其子域名走代理 |
| proxy-keywords.txt | `DOMAIN-KEYWORD,google` | 域名包含该关键词时走代理 |
| proxy-apps.txt | `PROCESS-NAME,ChatGPT.exe` | 指定程序的连接走代理 |
| fake-ip-filter.txt | `example.com` 或 `+.example.com` | 匹配域名返回真实 IP |

关键词名单已加入原订阅的 19 个词。`google` 可以匹配 `googleapis.com`、`googlevideo.com` 和 `googleusercontent.com`，`github` 可以匹配 `githubusercontent.com`。关键词在整个域名中查找，也会命中其他包含该字符串的域名。

空行与行首 `#` 注释会被忽略。逗号使用英文逗号。

## 使用

在 FlClash“配置资源 → 脚本”中新建或编辑脚本，完整填入新版 `FlClash-GitHub.js`。在节点订阅的“扩展”中选择它并立即应用，保持“规则”模式和虚拟网卡开启。

在“代理出口”里手动选择地区，再进入地区组手动选具体节点。本脚本使用订阅中的 `proxies` 节点列表，适用于当前星辰加速订阅类型。

为使脚本控制分流，需要禁用当前订阅使用的旧附加规则。DNS 页面若启用了“Fake-IP过滤”字段的界面覆写，取消该项覆写，改由脚本关联的名单控制。

匹配顺序为网站域名、域名关键词、应用，最后 `MATCH,DIRECT`。前三项任意一项命中即走代理，全部未命中则直连。所有地区组都是手动选择。

Fake-IP 过滤控制 DNS 返回的地址。连接的出口继续由代理名单决定。

## 日常修改与换电脑

在 GitHub 编辑对应 TXT 并提交。每 10 分钟自动尝试更新一次，需要立即使用时可手动更新规则集，再用新连接检查“请求”的规则与出口。

新电脑添加自己的节点订阅，再导入并关联同一个脚本，即可从这些固定网址读取名单。

脚本包含 37 条网站、19 条关键词、2 条应用和 6 条 Fake-IP 过滤规则作为首次下载前的备用内容。远程下载成功后由远程名单接管，后续更新失败时继续沿用已加载内容。

## 检查范围

已检查脚本执行、19 条关键词格式、Google API 和 GitHub 资源域名匹配、其余连接直连、手动分组、远程地址以及 600 秒更新参数。新关键词文件仍需上传 GitHub，实际更新与连接出口需应用后验证。

依据 [Mihomo classical 规则集格式](https://wiki.metacubex.one/config/rule-providers/content/) 和 [规则集更新配置](https://wiki.metacubex.one/config/rule-providers/)。
