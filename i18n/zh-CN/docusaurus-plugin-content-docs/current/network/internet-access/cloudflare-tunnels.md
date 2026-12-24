# 通过 Cloudflare 远程访问 BliKVM

<iframe
  style={{display: 'block', width: '100%', maxWidth: '560px', aspectRatio: '16 / 9', height: 'auto', border: 0}}
  src="https://player.bilibili.com/player.html?isOutside=true&aid=117817663817024&bvid=BV1yYUWzmEaf&cid=44610489043&p=1&autoplay=0"
  title="用 Codex 配置 Cloudflare Tunnel，远程访问 BliKVM V4"
  loading="lazy"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>

用管理员账号在 **设置 → 应用中心 → 商店** 安装 **Cloudflare**，再到 **设置 → 远程访问 → Cloudflare** 配置。连接器直接运行在 BliKVM 上，无需另找一台电脑运行 `cloudflared`。

| 你想做什么 | 启用哪项 | 需要准备 |
| --- | --- | --- |
| 用域名从外网打开 BliKVM 网页 | Cloudflare Tunnel | 接入 Cloudflare 的域名、Tunnel Token |
| 网页能打开，局域网视频正常，但外网 WebRTC 无法直连 | Cloudflare Realtime TURN | TURN Key ID 和对应的 API Token |
| 既要域名访问，又需要视频中继 | 两项都启用 | 分别准备以上两组凭据 |

:::tip 用 AI 自动配置 Cloudflare
Cloudflare 支持命令行（CLI）和 API。安装扩展后，如果你的 AI 助手能执行命令、操作 BliKVM 管理页面，并已获得相应授权，就可以让它自动完成从创建隧道、配置域名到启用设备连接的全过程。

例如，可以把下面的指令交给 AI 助手，先将示例域名和邮箱替换为你的实际信息：

> 请用 Cloudflare CLI 和 API 为 BliKVM 创建远程管理的隧道。先配置 Access，只允许 `me@example.com` 登录，再将 `kvm.example.com` 路由到设备本机的 HTTPS 服务。在 BliKVM 的「远程访问 → Cloudflare」中配置并启用 Tunnel，检查连接状态。保留 BliKVM 登录认证，不要在回复或日志中显示令牌。

需要视频中继时，还可以让 AI 通过 [Cloudflare CLI 创建 TURN 密钥](https://developers.cloudflare.com/realtime/turn/generate-credentials/)，再按第 3 节配置。请通过安全的凭据管理工具授权，不要把密钥粘贴到聊天中。详见 [Cloudflare Tunnel API 配置指南](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel-api/)。
:::

## 1. 从应用中心安装 Cloudflare

1. 在局域网内登录 BliKVM，确认能正常看到被控设备的画面。
2. 打开 **设置 → 应用中心 → 商店**，搜索 **Cloudflare**，点击 **安装**。
3. 安装完成后点击 **打开**，或进入 **设置 → 远程访问 → Cloudflare**。两个功能可以单独启用。已有网页访问方式、只需要视频中继时，可直接跳到第 3 节。

:::important 版本要求
[Cloudflare 扩展 2026.12.3](https://github.com/blikvm/blikvm-apps/releases/tag/cloudflared-v2026.12.3) 支持 ARM64 平台的 Pi 4B、CM4、RV1126B 和 BliKVM v4。要求 **System ≥ 3.1.3**，且 **BliKVM 核心 App ≥ 3.1.4-dev.2026121981**。

如果安装后找不到 Cloudflare 配置入口，请分别检查这两个版本。原版核心 App 3.1.3 不支持该扩展。安装扩展不会升级系统或核心 App，升级步骤见[更新与维护](../../function/update.md)。
:::

## 2. 用 Tunnel 通过域名访问网页

以下以 `kvm.example.com` 为例。请替换为自己的域名。

### 创建隧道并连接设备

1. 登录 [Cloudflare 控制台](https://dash.cloudflare.com/)，进入 **Networking → Tunnels**。创建一个由 Cloudflare 管理的隧道，例如 `blikvm`。
2. 打开隧道详情，在 **Overview → Tunnel token** 复制令牌。如果页面显示安装命令，只复制其中以 `eyJ` 开头的令牌，无需在设备上执行安装命令。
3. 回到 BliKVM 的 **设置 → 远程访问 → Cloudflare**，将令牌填入 **Cloudflare Tunnel** 的令牌栏，保存并启用 Tunnel。
4. 回到 Cloudflare 控制台，确认该隧道已有连接器在线，再配置域名。

### 限制访问并添加域名路由

:::warning 先限制访问，再发布域名
在 Cloudflare Zero Trust 的 **Access → Applications** 中添加自托管应用，填写 `kvm.example.com`，用允许策略限定可信用户或用户组。保留 BliKVM 自身的登录认证。请勿将令牌放进截图或共享日志。
:::

进入该隧道的 **Routes → Add route → Published application**，按下表配置并保存。

| 配置项 | 示例 | 说明 |
| --- | --- | --- |
| Hostname | `kvm.example.com` | 与 Access 策略保护的域名一致 |
| Service type | `HTTPS` | BliKVM 默认的 HTTP 端口用于跳转 |
| URL | `127.0.0.1:443` | 连接器和网页服务在同一台 BliKVM 上。若修改过端口，以[网页服务端口](../https.md)为准 |
| Origin Server Name | 设备证书中的 DNS 名称 | 证书签发给域名而非回环 IP 时，填写证书匹配的名称。连接器还需信任签发机构 |

建议通过 HTTPS 访问外部域名，并将 **HTTP Host Header** 留空，保留浏览器访问的域名。**Origin Server Name** 用于校验回源证书。如果网页能打开但登录或 WebSocket 握手返回 `403`，请检查 Access 策略和[反向代理配置](./reverse-proxy.md)。

使用自签名证书时，先按[证书配置说明](../certificates.md)处理源站信任。外部浏览器看到的 Cloudflare 证书和 BliKVM 的源站证书是两张不同的证书。

在 BliKVM 的 Cloudflare 状态面板核对域名。该面板列出指向本机 HTTP 80 或 HTTPS 443 的精确主机名。使用自定义端口时，以实际访问结果为准。

用手机关闭 Wi-Fi，通过移动网络打开 `https://kvm.example.com`。通过 Cloudflare Access 验证后，登录 BliKVM，检查视频和键鼠操作。**如果视频正常，可以跳过 TURN 配置。**

## 3. 按需启用 WebRTC 视频中继

Tunnel 负责网页访问。WebRTC 视频会另外建立媒体连接。如果只有外网视频连接失败，可以使用 Cloudflare Realtime TURN 中继。

1. 在 Cloudflare 控制台的 **Realtime → TURN** 中，为这台设备[创建专用 TURN 密钥](https://developers.cloudflare.com/realtime/turn/generate-credentials/)。
2. 在 BliKVM 的 **设置 → 远程访问 → Cloudflare** 中，找到 **Cloudflare Realtime TURN**，填入下面两项。

   | BliKVM 配置项 | Cloudflare 提供的值 |
   | --- | --- |
   | TURN Key ID | 该密钥的 ID（`uid`） |
   | API Token | 同一把 TURN 密钥的密钥值（`secret`） |

3. 保存并启用 TURN，然后**刷新正在观看视频的浏览器页面**，重新建立 WebRTC 连接。
4. 确认 BliKVM 可以向外访问 **UDP 3478**。浏览器端还支持通过 **TLS 443** 连接 TURN。使用中继可能产生 Cloudflare 流量费用。

连接器会自动刷新短期 WebRTC 凭据，无需手动复制临时用户名和密码。不要在 TURN 的 API Token 栏填写 Tunnel Token 或账号级 API Token。已保存的令牌保留在设备上，修改其他设置时，令牌栏留空即可沿用原值。

## 常见问题

| 现象 | 优先检查 |
| --- | --- |
| 商店中找不到 Cloudflare | 确认使用管理员账号、平台和版本符合要求，并检查设备能否访问[应用目录](https://github.com/blikvm/blikvm-apps/blob/HEAD/catalog/v2/catalog.json) |
| 隧道未连接 | 确认设备联网，令牌对应当前隧道，且未粘贴整条安装命令 |
| 隧道在线，但访问域名出现 502 | 检查 HTTPS 端口、源站证书名称和信任链。参阅[源站 TLS 设置](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/origin-parameters/) |
| 可以登录但没有视频 | 先确认局域网画面正常，再核对 TURN 密钥、UDP 3478 出站和浏览器刷新情况。继续查看 [WebRTC 连接排查](../../video/webrtc.md) |

Cloudflare 操作参考：[创建隧道与发布应用](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/) · [获取或轮换隧道令牌](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/)。
