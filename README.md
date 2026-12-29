# FlClash GitHub 远程规则

仓库为 `tingyudeshengyin/ziyong147258369`。这份脚本使用 `main` 分支根目录里的三份 TXT，FlClash 每 600 秒更新一次。规则集下载通过“代理出口”选中的节点完成。

## 首次上传

将下面四个文件上传到仓库根目录，保存到 `main` 分支。

- `proxy-domains.txt`，网站走代理。
- `proxy-apps.txt`，应用走代理。
- `fake-ip-filter.txt`，返回真实 IP 的域名。
- `FlClash-GitHub.js`，首次导入使用的远程版脚本。

这份 README 可一并上传，方便以后查看说明。

仓库当前尚为空。如果第一次提交后实际分支名称为其他名称，把脚本顶部 `repository.branch` 改成实际分支名称，再导入脚本。

## 导入 FlClash

在“配置资源 → 脚本”中新建脚本，完整粘贴 `FlClash-GitHub.js` 并保存。回到节点订阅的“扩展”页，选择这个脚本并立即应用。

保持“规则”模式及虚拟网卡开启。在“代理出口”里选地区，再到该地区组手动选具体节点。当前订阅的旧附加规则应禁用，让两份代理名单决定连接出口。若 DNS 页面设置过“Fake-IP 过滤”字段覆写，取消该项覆写。

网站或程序任意一项命中代理名单就走代理，其他连接全部直连。Fake-IP 过滤让命中域名返回真实 IP，连接路线仍由代理名单决定。

## 日常维护

打开 GitHub 中对应的 TXT，点击编辑，修改后提交保存。等 FlClash 下一次更新，或在规则集页面手动刷新，再使用新连接检查“请求”中的规则与出口。

网站名单每行使用 `+.example.com`，包含域名本身和所有子域名。省略协议、端口和网址路径。

应用名单每行使用 `PROCESS-NAME,ChatGPT.exe`，其中逗号为英文逗号。程序名以“请求”的来源进程名为准。

Fake-IP 名单填 `example.com` 时精确匹配，填 `+.example.com` 时同时匹配子域名。

空行以及以 `#` 开头的整行注释会被忽略。

本远程版使用 FlClash 内核原生的 TXT 格式，更新名单时直接编辑 GitHub 文件即可。离线便携包中的生成器仍适用于离线版本。

## 换电脑

先添加自己的节点订阅，再导入同一份 `FlClash-GitHub.js` 并选择应用。此后该电脑从相同地址读取名单。

脚本携带当前 56 条网站、2 条应用和 6 条 Fake-IP 过滤规则，作为首次成功下载前的备用内容。加载远程名单后由远程内容接管，后续更新失败时沿用已加载的规则。GitHub 保存后，实际更新还受下载成功与缓存状态影响，以规则集的更新结果和新连接记录为准。

此版本已检查脚本执行、URL、备用规则、更新周期以及跨电脑缓存路径处理。三份远程文件在上传前仍不可下载，发布后需要再次核对直链内容。

实现依据为 [Mihomo 远程规则集配置](https://wiki.metacubex.one/config/rule-providers/) 和 [FlClash 内核规则集定义](https://github.com/concord-net/concord/blob/main/crates/config/src/provider.rs)。
