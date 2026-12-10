# Monitoring

BliKVM reports its health over the same HTTPS API as the web interface. A monitoring system polls one address and reads JSON. Nothing is installed on BliKVM, and BliKVM does not run an SNMP agent. Any tool that can send an HTTPS request with a header and read JSON can collect these values.

## Create a token for monitoring

1. Go to **Settings → Account Management**.
2. Open **My API tokens** and select **Create API token**.
3. Enter a **Token name**, for example `monitoring`. Choose **Expires after**: 7, 30, 90 or 365 days (the default is 90 days). Keep the default permission, **View video**. Monitoring needs no other permission.
4. Select **Create API token** in the form, then **Copy token**. The token is shown only once.

![Create API token form with the name monitoring, 365 days and View video](/assets/images/software-current/monitoring-token-en.png)

A token stops working when its period ends, after at most 365 days. Set a reminder to replace it before then, or the monitoring system stops receiving values.

## Read the values

These examples assume `BLIKVM_URL` is the device's HTTPS origin, `BLIKVM_API_TOKEN` is the token and the certificate is trusted:

```sh
curl --fail --show-error \
  --header "Authorization: Bearer $BLIKVM_API_TOKEN" \
  "$BLIKVM_URL/api/v1/system/metrics"
```

Example response (values shortened):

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

BliKVM reads the values when the request arrives. A poll interval of 30 to 60 seconds is enough for these values.

## Fields

| Value | JSON path | Unit | Notes |
| --- | --- | --- | --- |
| Device uptime | `data.system.uptimeSec` | seconds | Time since BliKVM booted. Do not use `data.uptimeSec`: it is the uptime of the BliKVM service and restarts after every application restart or update. |
| Memory total | `data.system.memTotalKB` | KiB | |
| Memory available | `data.system.memAvailableKB` | KiB | Memory used in percent = 100 × (total − available) ÷ total. |
| Temperature | `data.system.thermalC["cpu-thermal"]` | °C | One value per thermal zone, named by the zone type. BliKVM v4 reports `cpu-thermal`, `gpu-thermal`, `ve-thermal` and `ddr-thermal`; CM4 reports `cpu-thermal`. |
| CPU load | `data.system.loadAvg1`, `loadAvg5`, `loadAvg15` | | Linux load averages. |
| CPU usage | `data.system.cpuUsagePercent` | % | `null` until BliKVM has two samples. |
| Storage | `data.storage.totalBytes`, `usedBytes`, `availBytes` | bytes | The data partition (`/data`), where virtual media images and settings are kept. |

Monitor `data.storage`, not the root file system. On BliKVM OS the root file system (`/`) is a read-only system image that is always 100% full, which is normal. `data.storage` is missing on application versions released before this field, and when the data partition cannot be read.

A field that the device cannot read is left out of the response. Configure the monitoring system to report a missing value, not to treat it as zero.

## Example: Zabbix

Zabbix reads the API with an HTTP agent item and JSONPath preprocessing.

1. Create a host for BliKVM and add a user macro `{$BLIKVM_TOKEN}` with the token. Set the macro type to **Secret text**.
2. Add a master item: type **HTTP agent**, URL `https://192.0.2.10/api/v1/system/metrics`, **Headers** name `Authorization`, value `Bearer {$BLIKVM_TOKEN}`, update interval `1m`, type of information **Text**.
3. Add a dependent item for each value with one **JSONPath** preprocessing step:

| Item | JSONPath | Type of information |
| --- | --- | --- |
| Uptime | `$.data.system.uptimeSec` | Numeric (float) |
| Memory total | `$.data.system.memTotalKB` | Numeric (unsigned) |
| Memory available | `$.data.system.memAvailableKB` | Numeric (unsigned) |
| CPU temperature | `$.data.system.thermalC['cpu-thermal']` | Numeric (float) |
| Storage available | `$.data.storage.availBytes` | Numeric (unsigned) |
| Storage total | `$.data.storage.totalBytes` | Numeric (unsigned) |

4. Calculate percentages, for example memory used, with a calculated item from the dependent items.

Zabbix 8.0 then lists the values under **Monitoring → Latest data**:

![Zabbix Latest data with BliKVM uptime, memory, storage and temperature](/assets/images/software-current/monitoring-zabbix-latest-data.png)

Other monitoring systems follow the same pattern: one HTTPS request with the `Authorization` header, then one value per JSON path.

## Security

- Store the token in the monitoring system's secret storage. Keep it out of URLs, screenshots and shared logs.
- A token with **View video** can also open the video stream and snapshots. Give it only to the monitoring system and revoke it when it is no longer used.
- Use HTTPS and keep certificate verification on. The default device certificate is self-signed, so a monitoring system rejects it until you trust it: add the device certificate to the monitoring system's trusted certificates, or install your own certificate (see [HTTPS certificates](../network/certificates.md)). The address you poll must also appear in the certificate, or verification fails.
- Do not expose the BliKVM API to the internet for monitoring. Poll it from the management network or over a VPN.

See [API documentation](../development/api.mdx) for the full API contract and [Account management](../getting-started/auth.mdx) for tokens and permissions.
