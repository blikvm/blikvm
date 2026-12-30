# Virtual media

Virtual media presents a USB flash drive or CD/DVD to the controlled computer for installers, rescue systems and file transfer.

Open **Virtual Media** in the toolbar. The USB data connection and storage class must work. Media use requires media permission; uploads also need upload permission.

[![Demo virtual media](/assets/images/software-current/virtual-media-en-detail.png)](/assets/images/software-current/virtual-media-en.webp)

*Demo screenshot: names, capacities and mount states are simulated; no real installer was run.*

## Mount an installer image

1. Obtain an image matching the computer's architecture and boot mode and check BliKVM free space.
2. Open the CD/DVD image area and upload an ISO. If URL import is available, BliKVM downloads it and must be able to reach the URL itself.
3. Wait for completion and the list entry. Upload success does not mean mounted.
4. Select **Mount** and confirm mounted status with an **Eject** action.
5. Open the computer's firmware boot menu and choose its USB / CD/DVD entry. Keys and names depend on the computer.
6. Confirm the installer or rescue environment starts. Eject afterward to avoid booting the installer again.

ISO is presented as read-only CD/DVD. Use the flash-drive flow for ordinary files. Renaming a file `.iso` does not make it bootable.

## Mount an ISO directly from a URL

On versions that show **Mount URL**, open **Virtual Media → CD/DVD Images → Image URL**, paste the HTTP or HTTPS URL of an ISO file, and select **Mount URL**.

BliKVM reads the required portions of the ISO from the server as the computer requests them. The ISO is read-only, and the full file is never saved to BliKVM storage. The server must be reachable from BliKVM and support HTTP byte-range requests (`206 Partial Content`). Keep the link and server available until you select **Eject**.

Use **Import from URL** to keep a local copy for later use. On RV1126B, direct mounting also needs a system image with FUSE support.

## Transfer files with the flash drive

1. Open the **Flash Drive** tab. If uninitialized, an administrator must initialize it; ordinary media-use permission does not grant service initialization or destruction.
2. While disconnected, upload ordinary files in the file area.
3. Wait for upload, then **Connect to host**. The computer should detect a USB disk for reading and writing.
4. To retrieve computer-written files, finish writes and safely eject on that computer, disconnect in the web interface, refresh the list and download.

The browser upload area is hidden while connected to prevent simultaneous filesystem writes. CD/DVD and flash-drive modes share the storage connection; switching may disconnect an existing CD/DVD image. Review the confirmation.

**Destroy service deletes the virtual disk and its data**; it is not an ordinary disconnect action. URL import, initialization and destruction need device-configuration permission and are normally administrator tasks.

### Organize files on the virtual drive

On development builds with the flash drive file manager, safely eject the drive on the computer and disconnect it in the console. Open the destination folder to upload files. Use **New folder**, rename an item, or choose **Move** and confirm the destination with **Move here**. Check the resulting path before reconnecting the drive. Deleting a folder removes its contents.

If the disk appears but copying is unusually slow, check the [USB link speed](./usb.md).

## Open the drive from your own computer (WebDAV)

In BliKVM 3.1.4 and later, your own computer can open the Virtual USB Drive as a network folder. You can copy, rename and delete files without the browser. The network folder is paused while the drive is connected to the controlled computer.

Before you start:

- In **Virtual Media → Virtual USB Drive**, set the capacity and select **Create Virtual USB Drive**.
- Open BliKVM at its own address with `https://`.
- Keep **Device sign-in** on. Only administrators can turn on and use the network folder.

### Set up

1. Open **Virtual Media → Virtual USB Drive**. If the drive is connected to the controlled computer, eject it there, then select **Disconnect from Host**.
2. Turn on **Network access**. The status shows **Available**.
3. Select your system under **Your computer**.
4. If the page asks **Confirm it is you**, enter your BliKVM account password and, if the page asks for it, the one-time password. Select **Create password** and save the password in a safe place. It is shown only once. It works for 90 days, or until you change your account password or two-factor authentication. Your account password does not work here.
5. Copy the address and follow the steps for your computer below: Windows, Mac or Linux.

![Network access is on, with the steps for Windows](/assets/images/software-current/virtual-media-network-access.png)

If your computer shows a certificate warning, turn on local discovery in **Settings → Network → Network Details**. Then select **Download certificate** on the Virtual USB Drive page, install the certificate on your computer and use the `.local` address. The `.local` address works only on the same local network. If it does not open, try the address under **It does not connect**.

Some file managers show an empty folder without an error when the sign-in fails. Sign in again with the network drive password, not with your account password.

### If you have Windows

Use File Explorer as follows, or add the `https://` address to a WebDAV app. Steps 1 and 2 need administrator rights in Windows.

1. Turn on local discovery in **Settings → Network → Network Details**. On the Virtual USB Drive page, select **Download certificate**. Open the file and install it for **Local Machine** under **Trusted Root Certification Authorities**.
2. Start the **WebClient** service in the Windows **Services** app.
3. In File Explorer, open **This PC**, select **Map network drive**, enter the `.local` address from the Virtual USB Drive page and select **Finish**.

   ![The address in the Map Network Drive window](/assets/images/software-current/virtual-media-windows-map-drive.png)

4. Sign in with the username and the network drive password. The drive opens like any other folder.

   ![The network drive in File Explorer](/assets/images/software-current/virtual-media-windows-open-drive.png)

Windows [limits WebClient file transfers to 50 MB by default](https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector). If you copy a larger file from the drive to your computer, Windows reports that the file size exceeds the limit allowed. For larger files, use the download button in the file list of the Virtual USB Drive in BliKVM, or use a WebDAV app. You can also increase `FileSizeLimitInBytes` in the registry under `HKLM\SYSTEM\CurrentControlSet\Services\WebClient\Parameters` and restart the service.

### If you have a Mac

1. Open **Finder** and press **Command + K**.
2. Paste the `https://` address and select **Connect**.
3. Choose **Registered User** and sign in with the username and the network drive password.

### If you have Linux

**GNOME**

1. Open **Files**, then **Other Locations** or **Network**.
2. Paste the `davs://` address under **Connect to Server** and connect.
3. Sign in with the username and the network drive password.

**Raspberry Pi OS**

1. Open the file manager. Replace the text in the address bar with the `davs://` address and press **Enter**.
2. If **Identity Verification Failed** appears, check that the address is the address of your BliKVM. Select **Yes** only on a network that you trust.

   ![The certificate warning on Raspberry Pi OS](/assets/images/software-current/virtual-media-linux-certificate.png)

3. Enter the username and the network drive password, then select **Connect**.

### Check that it works

1. Copy a small text file to the network folder. It must also appear in the file list of the Virtual USB Drive in BliKVM; refresh the list if necessary.
2. Copy the file back to your computer and open it.
3. Close the network folder. In BliKVM, select **Connect to Host**. The file must be on the USB disk of the controlled computer.
4. Eject the disk on the controlled computer, then select **Disconnect from Host**. The network folder is available again.

On Linux or macOS you can also check the connection in a terminal. Replace the username, the address and the path of the downloaded certificate. `curl` asks for the network drive password:

```sh
curl -sS -o /dev/null -w '%{http_code}\n' --cacert blikvm-local-ca.crt \
  -u YOUR_USERNAME -X PROPFIND -H 'Depth: 1' \
  https://YOUR_DEVICE.local/drive/
```

| Result | Meaning |
| --- | --- |
| `207` | The network folder works. |
| `000` | No connection. Read the error line: the address was not found, or the certificate does not match. |
| `401` | The username or the network drive password is wrong, expired or revoked. |
| `403` | **IP Access Rules** block this computer, or the command was sent without `Depth: 1`. |
| `404` | **Network access** or **Device sign-in** is off. |
| `429` | Too many failed sign-ins. Wait, then try again. |
| `503` | The drive is connected to the controlled computer, is in use, or does not exist. |

One file can be at most 4 GB, a limit of the FAT32 format. If the page shows **Read-only**, follow the instruction beside it. To stop access for one computer, revoke its password in **Account Management → My API tokens**.

## Disconnect safely

Finish writes and safely eject writable media on the computer before disconnecting on BliKVM. Do not delete, replace or disconnect an image during installation or disk writes. Delete stored files only after confirming the computer no longer uses them.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Upload / import fails | Space, upload permission, connection and device access to the URL |
| Uploaded but no disk on computer | Mount state, USB data cable and storage class |
| Media detected but not bootable | Architecture, UEFI / legacy mode, Secure Boot requirements and boot order |
| Installer returns after installation | Eject the image or adjust boot order |
| Input fails after USB changes | USB function combination and compatibility; reconfiguration can reconnect devices |

Use current USB settings. The old `/mnt/exec/release/config/app.json` storage configuration does not apply.

## External image storage API

In 3.1.4 development builds, list available USB drives with `GET /api/v1/msd/drives`. With device configuration permission, select the image store through `POST /api/v1/msd/store` and check the result through `GET /api/v1/msd/state`. NTFS is read-only. This selects where BliKVM stores images, independently of the virtual USB drive presented to the computer.
