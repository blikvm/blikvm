// Chinese product manuals are reviewed independently.
export default {
  "tutorialSidebar": [
    "index"
  ],
  "blikvmSidebar": [
    {
      "type": "link",
      "label": "← 全部产品手册",
      "href": "/zh-CN/docs/"
    },
    "manuals/blikvm/index",
    {
      "type": "category",
      "label": "设备指南",
      "items": [
        "device-guides/BliKVM-v4-guide",
        "device-guides/BliKVM-v3-guide",
        "device-guides/BliKVM-v2-guide",
        "device-guides/BliKVM-v1-guide"
      ]
    },
    {
      "type": "category",
      "label": "快速开始",
      "items": [
        "getting-started/first-steps",
        "getting-started/web-interface",
        "getting-started/auth",
        "getting-started/faq"
      ]
    },
    {
      "type": "category",
      "label": "视频",
      "items": [
        "video/video-modes",
        "video/webrtc",
        "video/edid",
        "video/hdmi-passthrough",
        "video/latency"
      ]
    },
    {
      "type": "category",
      "label": "外设",
      "items": [
        "peripheral-devices/keyboard-mouse/mouse",
        "peripheral-devices/keyboard-mouse/shortcuts",
        "peripheral-devices/paste-ocr",
        "peripheral-devices/keyboard-mouse/mouse-jiggler",
        "peripheral-devices/keyboard-mouse/hid-passthrough",
        "peripheral-devices/gamepad",
        "peripheral-devices/two-way-audio",
        "video/cameras",
        "peripheral-devices/usb",
        "peripheral-devices/msd",
        "peripheral-devices/kvm-switch"
      ]
    },
    {
      "type": "category",
      "label": "网络与远程访问",
      "items": [
        "network/notes",
        "network/static-ip",
        "network/wifi",
        "network/usb-4g",
        "network/https",
        "network/certificates",
        "network/security",
        {
          "type": "category",
          "label": "远程接入方案",
          "items": [
            "network/internet-access/overview",
            "network/internet-access/wireguard",
            "network/internet-access/tailscale",
            "network/internet-access/zerotier",
            "network/internet-access/netbird",
            "network/internet-access/port-forwarding",
            "network/internet-access/reverse-proxy",
            "network/internet-access/cloudflare-tunnels",
            "network/internet-access/cloud",
            "function/ddns-go"
          ]
        },
        "function/wake-on-lan"
      ]
    },
    {
      "type": "category",
      "label": "进阶使用",
      "items": [
        "function/app-center",
        "function/manager",
        "function/update",
        "function/fan",
        "function/OLED-display",
        "function/rtc",
        "function/interface-preferences",
        "function/remote-phone-control",
        "function/atx",
        "function/ipmi-redfish",
        "function/serial-terminal",
        "function/ssh",
        "function/scripts",
        "function/vnc",
        "function/expand-filesystem",
        "function/diagnostics",
        "function/monitoring",
        "function/factory-reset",
        "getting-started/flashing-os"
      ]
    },
    {
      "type": "category",
      "label": "装配与接线",
      "items": [
        "installation-instructions/BliKVM-v2-installation",
        "installation-instructions/BliKVM-v3-installation"
      ]
    },
    {
      "type": "category",
      "label": "开发者",
      "items": [
        "development/architecture",
        "development/api",
        "development/webrtc-demo",
        "development/keyboard-api"
      ]
    }
  ],
  "bliswitchSidebar": [
    {
      "type": "link",
      "label": "← 全部产品手册",
      "href": "/zh-CN/docs/"
    },
    "manuals/bliswitch/index",
    "device-guides/BliSwitch-v1-guide",
    "device-guides/BliSwitch-v2-guide",
    {
      "type": "link",
      "label": "接入 BliKVM",
      "href": "/zh-CN/docs/peripheral-devices/kvm-switch"
    }
  ],
  "captureSidebar": [
    {
      "type": "link",
      "label": "← 全部采集模块",
      "href": "/zh-CN/docs/manuals/capture/"
    },
    "capture/linux-integration",
    "accessories/hdmi-csi-i2s"
  ],
  "atxSidebar": [
    {
      "type": "link",
      "label": "← 全部产品手册",
      "href": "/zh-CN/docs/"
    },
    "manuals/atx/index",
    "accessories/atx-guide",
    {
      "type": "link",
      "label": "接入 BliKVM",
      "href": "/zh-CN/docs/function/atx"
    }
  ],
  "splitterSidebar": [
    {
      "type": "link",
      "label": "← 全部产品手册",
      "href": "/zh-CN/docs/"
    },
    "manuals/splitter/index",
    "accessories/usb-splitter-guide"
  ],
  "c778Sidebar": [
    {
      "type": "link",
      "label": "← 全部采集模块",
      "href": "/zh-CN/docs/manuals/capture/"
    },
    "device-guides/C778",
    "capture/c778-raspberry-pi-5",
    "capture/c778-rv1126b",
    {
      "type": "link",
      "label": "Linux 接入与排查",
      "href": "/zh-CN/docs/capture/linux-integration"
    }
  ],
  "c792Sidebar": [
    {
      "type": "link",
      "label": "← 全部采集模块",
      "href": "/zh-CN/docs/manuals/capture/"
    },
    "device-guides/C792",
    {
      "type": "link",
      "label": "Linux 接入与排查",
      "href": "/zh-CN/docs/capture/linux-integration"
    }
  ],
  "c790Sidebar": [
    {
      "type": "link",
      "label": "← 全部采集模块",
      "href": "/zh-CN/docs/manuals/capture/"
    },
    "device-guides/C790",
    {
      "type": "link",
      "label": "Linux 接入与排查",
      "href": "/zh-CN/docs/capture/linux-integration"
    }
  ],
  "c779Sidebar": [
    {
      "type": "link",
      "label": "← 全部采集模块",
      "href": "/zh-CN/docs/manuals/capture/"
    },
    "device-guides/C779",
    {
      "type": "link",
      "label": "Linux 接入与排查",
      "href": "/zh-CN/docs/capture/linux-integration"
    }
  ]
};
