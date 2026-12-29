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
