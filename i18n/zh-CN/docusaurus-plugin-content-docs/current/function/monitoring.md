# 设备监控

BliKVM 通过与网页界面相同的 HTTPS API 提供运行状态。监控系统只需轮询一个地址并读取 JSON。BliKVM 上无需安装任何程序，也不运行 SNMP 代理。任何能够发送带请求头的 HTTPS 请求并解析 JSON 的工具都可以采集这些数值。

## 创建监控用令牌

1. 进入**设置 → 账号管理**。
2. 展开**我的 API 令牌**，点击**创建 API 令牌**。
3. 填写**令牌名称**，例如 `monitoring`。选择**有效期**：7、30、90 或 365 天（默认 90 天）。保留默认权限**观看视频**，监控不需要其他权限。
4. 在表单中点击**创建 API 令牌**，再点击**复制令牌**。令牌只显示一次。

![令牌名称 monitoring、有效期 365 天、观看视频的创建表单](/assets/images/software-current/monitoring-token-zh.png)

令牌到期后失效，最长有效期为 365 天。请在到期前设置提醒并更换令牌，否则监控系统将无法继续获取数据。

## 读取数据

以下示例假设 `BLIKVM_URL` 是设备的 HTTPS 地址，`BLIKVM_API_TOKEN` 是该令牌，且证书受信任：

```sh
curl --fail --show-error \
  --header "Authorization: Bearer $BLIKVM_API_TOKEN" \
  "$BLIKVM_URL/api/v1/system/metrics"
```

响应示例（已精简）：

```json
{
  "ok": true,
  "data": {
    "uptimeSec": 3600,
    "pid": 812,
    "system": {
      "cpuUsagePercent": 12.5,
      "uptimeSec": 58348.1,
      "loadAvg1": 0.42,
      "memTotalKB": 928156,
      "memAvailableKB": 631292,
      "thermalC": { "cpu-thermal": 49.8 }
    },
    "storage": {
      "path": "/data",
      "totalBytes": 61496946688,
      "usedBytes": 13702914048,
      "availBytes": 44652630016
    }
  }
}
```

BliKVM 在收到请求时读取这些数值。对这些数值来说，30 到 60 秒的轮询间隔已经足够。

## 字段说明

| 数值 | JSON 路径 | 单位 | 说明 |
| --- | --- | --- | --- |
| 设备运行时间 | `data.system.uptimeSec` | 秒 | BliKVM 开机以来的时间。不要使用 `data.uptimeSec`：它是 BliKVM 服务的运行时间，每次应用重启或更新后都会重新计时。 |
| 内存总量 | `data.system.memTotalKB` | KiB | |
| 可用内存 | `data.system.memAvailableKB` | KiB | 内存使用率 = 100 × (总量 − 可用) ÷ 总量。 |
| 温度 | `data.system.thermalC["cpu-thermal"]` | °C | 每个温区一个数值，以温区类型命名。BliKVM v4 提供 `cpu-thermal`、`gpu-thermal`、`ve-thermal` 和 `ddr-thermal`；CM4 提供 `cpu-thermal`。 |
| CPU 负载 | `data.system.loadAvg1`、`loadAvg5`、`loadAvg15` | | Linux 平均负载。 |
| CPU 使用率 | `data.system.cpuUsagePercent` | % | BliKVM 取得两次采样之前为 `null`。 |
| 存储 | `data.storage.totalBytes`、`usedBytes`、`availBytes` | 字节 | 数据分区（`/data`），用于存放虚拟介质镜像和设置。 |

请监控 `data.storage`，不要监控根文件系统。在 BliKVM OS 上，根文件系统（`/`）是只读系统镜像，始终显示 100% 已用，这是正常现象。在加入该字段之前发布的应用版本中，以及数据分区无法读取时，响应中没有 `data.storage`。

设备无法读取的字段不会出现在响应中。请让监控系统把缺失的数值报告为缺失，而不是当作 0。

## 示例：Zabbix

Zabbix 可以使用 HTTP agent 监控项和 JSONPath 预处理读取该 API。

1. 为 BliKVM 创建主机，并添加用户宏 `{$BLIKVM_TOKEN}` 保存令牌。宏类型设为 **Secret text**。
2. 添加主监控项：类型 **HTTP agent**，URL `https://192.0.2.10/api/v1/system/metrics`，**Headers** 名称 `Authorization`、值 `Bearer {$BLIKVM_TOKEN}`，更新间隔 `1m`，信息类型 **Text**。
3. 为每个数值添加一个从属监控项，并配置一个 **JSONPath** 预处理步骤：

| 监控项 | JSONPath | 信息类型 |
| --- | --- | --- |
| 运行时间 | `$.data.system.uptimeSec` | Numeric (float) |
| 内存总量 | `$.data.system.memTotalKB` | Numeric (unsigned) |
| 可用内存 | `$.data.system.memAvailableKB` | Numeric (unsigned) |
| CPU 温度 | `$.data.system.thermalC['cpu-thermal']` | Numeric (float) |
| 可用存储 | `$.data.storage.availBytes` | Numeric (unsigned) |
| 存储总量 | `$.data.storage.totalBytes` | Numeric (unsigned) |

4. 百分比（例如内存使用率）可用计算监控项根据从属监控项得出。

Zabbix 8.0 随后会在 **Monitoring → Latest data** 中列出这些数值：

![Zabbix 最新数据中显示的 BliKVM 运行时间、内存、存储和温度](/assets/images/software-current/monitoring-zabbix-latest-data.png)

其他监控系统的做法相同：发送一个带 `Authorization` 请求头的 HTTPS 请求，再按 JSON 路径逐个读取数值。

## 安全

- 将令牌保存在监控系统的密钥存储中，不要放进 URL、截图或共享日志。
- 拥有**观看视频**权限的令牌也可以打开视频流和截图。只将它交给监控系统使用，不再使用时及时撤销。
- 使用 HTTPS 并保持证书校验开启。设备默认证书是自签名的，监控系统会拒绝它，除非先信任：把设备证书加入监控系统的受信任证书，或安装你自己的证书（见 [HTTPS 证书](../network/certificates.md)）。轮询所用的地址还必须出现在证书中，否则校验会失败。
- 不要为了监控而把 BliKVM API 暴露到互联网。请从管理网络或通过 VPN 轮询。

完整 API 约定见 [API 文档](../development/api.mdx)，令牌与权限见 [账号与安全](../getting-started/auth.mdx)。
