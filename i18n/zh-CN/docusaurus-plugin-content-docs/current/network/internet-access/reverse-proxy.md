# 反向代理

**建议浏览器到反向代理、反向代理到 BliKVM 两段都使用 HTTPS。** 例如，浏览器打开 `https://kvm.example.com`，代理回源到设备的 [HTTPS 端口](../https.md)。设备的 HTTP 端口默认用于跳转，直接用它回源可能导致反复跳转或 WebSocket 握手失败。

代理转发网页、API 和 WebSocket 信令。WebRTC 音视频还需要独立可达的媒体通路。

## 部署检查表

1. 先确认代理服务器可以访问设备的 HTTPS 地址。
2. 配置域名与证书，保留原始 Host / 转发信息，并支持 WebSocket 升级。
3. 对长连接设置合适的超时；虚拟介质与升级包上传还需匹配上传大小限制。
4. 使用能够校验上游证书的部署方式。不要将关闭设备认证作为解决代理错误的办法。
5. 分别测试网页、登录、WebRTC、终端和必要的文件上传。

## Nginx 配置示例

将以下两段配置放在 `http` 块内。替换外部域名、证书路径、设备地址和端口。`proxy_ssl_name` 应填写设备证书中的 DNS 名称，并让 Nginx 信任签发机构。如果设备使用自签名证书，先核对证书，再将它加入信任列表。详见[证书配置](../certificates.md)。

```nginx
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

server {
    listen 443 ssl;
    server_name kvm.example.com;
    ssl_certificate     /etc/nginx/tls/public-chain.pem;
    ssl_certificate_key /etc/nginx/tls/public-key.pem;

    location / {
        proxy_pass https://192.168.1.50:443;
        proxy_ssl_server_name on;
        proxy_ssl_name device.example.lan;
        proxy_ssl_trusted_certificate /etc/nginx/tls/device-ca.pem;
        proxy_ssl_verify on;

        proxy_http_version 1.1;
        proxy_set_header Host $http_host;
        proxy_set_header X-Forwarded-Host $http_host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;
        proxy_read_timeout 3600s;
    }
}
```

保留浏览器访问时的 `Host`，包括非默认端口。例如访问 `https://kvm.example.com:8443` 时，应转发 `kvm.example.com:8443`。Nginx 的 `$host` 会丢失端口。如果回源必须改写 `Host`，请在可信代理入口用原始域名和端口覆盖 `X-Forwarded-Host`。保持 `Origin` 和 `Sec-Fetch-Site` 不变。

运行 `nginx -t` 检查配置，通过后重新加载。用外部 HTTPS 地址登录，在浏览器开发者工具的「网络」面板中检查 `/api/v1/stream/webrtc/signaling` 的 WebSocket 握手是否返回 `101`，再确认视频画面持续更新。使用 [Cloudflare Tunnel](./cloudflare-tunnels.md) 时，除非路由有特殊要求，建议将 **HTTP Host Header** 留空。

## 常见故障

| 现象 | 重点检查 |
| --- | --- |
| 登录、保存设置或 WebSocket 握手返回 `403` | 检查代理访问策略、外部域名和端口，以及每一层代理是否保留来源信息。请勿关闭登录保护 |
| 静态页面可见但无法登录 | Cookie、同源信息、HTTPS 及认证请求是否正常转发 |
| 视频一直连接中 | WebSocket 信令及独立媒体通路，见 [WebRTC](../../video/webrtc.md) |
| 上传中断 | 代理的请求体大小、缓冲和超时限制 |
| IP 规则识别异常 | 代理与设备的实际来源地址；不要假设所有转发头都受信任 |

若使用固定端口媒体通路，HTTPS 可以由代理提供，UDP 仍需按[端口转发](./port-forwarding.md)单独部署。用 VPN 访问时，则检查 VPN 地址与路由。
