# BliKVM Manager

Keep BliKVM devices from offices, labs and server rooms in one local directory. Search by name, address or notes, filter by group and choose a network address to open a console.

![Manager with groups, network selectors and service status](/assets/images/software-current/manager-en.png)

*Sample data. Online means the managing device can reach the target BliKVM service. Check PC power and HDMI signal separately on the target console.*

## Install on the managing device

- Use an administrator account, System **3.1.3** or later and core App **3.1.4-dev.2026122105** or later with standalone app pages. App 3.1.3 cannot open Manager even if the system has been upgraded.
- Choose a BliKVM that can reach the target networks. Open **Settings → App Center → Store**, install **BliKVM Manager** and open its standalone page under **Installed**. Managed devices need no extension.

## Build a directory

1. Select **Discover devices** to find announcements over mDNS on the LAN. You can also add a private IPv4 address or an advertised `.local` name manually, with an optional HTTPS port.
2. Set a local alias, group and notes. Add LAN, mDNS, VPN and public domain entries as needed. When traveling, select VPN as the default network in your browser.
3. Choose **Open** to go directly to the target address and sign in there. The browser must also be able to reach that address. For remote use, [set up network access](../network/internet-access/overview.md) first.
4. Save up to 100 entries. Review imports before appending them and protect exported files because they contain device information.

## Understand status

Manager checks service availability only while the directory is open. The browser and the managing device may use different routes. If an online entry fails to open, verify the address selected in the browser and its route. If it appears offline, check connectivity from the managing device and support for the health endpoint on the target.

Manager stores no target credentials and does not proxy console traffic. For ongoing resource checks, see [monitoring](./monitoring.md). To select among several computers connected to a single BliKVM, see [BliSwitch](../peripheral-devices/kvm-switch.md).
