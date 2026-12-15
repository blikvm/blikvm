# 粘贴与文本提取

<iframe
  style={{display: 'block', width: '100%', maxWidth: '560px', aspectRatio: '16 / 9', height: 'auto', border: 0}}
  src="https://player.bilibili.com/player.html?isOutside=true&aid=117783757064966&bvid=BV1qBCXzuECD&cid=44443763593&p=1&autoplay=0"
  title="BliKVM 多语言与 Emoji 粘贴演示（哔哩哔哩）"
  loading="lazy"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>

## 通过模拟键盘输入文本

工具栏点击**粘贴**，输入或粘贴文本，再按界面发送。先在被控电脑文本编辑器中测试一小段，核对键盘布局和换行，再输入正式内容。

文本通过键盘事件到达电脑，不是共享剪贴板，也不上传文件。被控系统的键盘布局、输入法、焦点及网页所支持的字符转换都会影响结果；不要默认任意 Unicode 文本都能直接输入。长文本需要逐步输入，发送期间保持焦点，并观察任务状态。

## 粘贴文本需要配置被控电脑吗？

英文、数字和当前键盘布局能直接打出的标点可直接粘贴。只需在 BliKVM 选择与被控电脑一致的键盘布局，无需在被控端运行命令或修改注册表。能用当前布局直接输入的重音字母也适用。

要粘贴当前布局打不出的字符（例如中文、日文），请在 BliKVM 的 **粘贴** 窗口中选择 **远程操作系统**。选择 **未设置** 时只能发送当前布局可直接输入的字符。

以下操作均在**被控电脑**上完成，无需安装 BliKVM 客户端。配置后，先在被控电脑的文本编辑器里试发 `中文テスト`，确认无误再发送长文本。

### Windows

在 BliKVM 中选择 **Windows**，键盘布局与被控电脑保持一致。将输入法切换到英文输入模式。

用被控电脑当前登录的用户打开 PowerShell 或命令提示符，先查询并记下原值。提示找不到注册表项或值，通常表示尚未配置。

```powershell
reg.exe query "HKCU\Control Panel\Input Method" /v EnableHexNumpad
```

如果结果已经是 `REG_SZ    1`，可以跳过设置。否则运行以下命令，启用 Alt 加数字小键盘加号的十六进制输入方式。

```powershell
reg.exe add "HKCU\Control Panel\Input Method" /v EnableHexNumpad /t REG_SZ /d 1 /f
```

保存工作，**注销 Windows 并重新登录**，再测试粘贴。

如需撤销，若原来已有该值，请恢复原值。仅在原来没有该值时运行以下删除命令。撤销后也需要注销并重新登录。

```powershell
reg.exe delete "HKCU\Control Panel\Input Method" /v EnableHexNumpad /f
```

### macOS

1. 在 BliKVM 中选择 **Mac**。键盘布局会自动固定为 **English (US)**。
2. 在 Mac 上打开 **系统设置 → 键盘 → 文本输入 → 编辑**。也可以在终端运行以下命令打开键盘设置。

```bash
open 'x-apple.systempreferences:com.apple.Keyboard-Settings.extension'
```

点击 **+**，搜索并添加 **Unicode Hex Input**（Unicode 十六进制输入法）。然后在菜单栏的输入法菜单中**切换到这个输入法**。仅添加不会自动启用。

在「文本编辑」里按住 `Option`，依次输入 `4e2d` 后松开，应出现「中」。粘贴结束后可以切回原输入法，以免影响部分 Option 快捷键。

### Linux

在 BliKVM 中选择 **Linux**，键盘布局与被控电脑保持一致。通常无需运行配置命令，具体取决于目标应用和输入法是否支持 Unicode 输入。

在目标应用里按下并松开 `Ctrl+Shift+U`，输入 `4e2d`，再按空格。若出现「中」，即可测试粘贴。若出现数字或触发快捷键，请先检查键盘布局，或换用支持该输入方式的编辑器。

## 从画面提取文字

工具栏点击**文本提取**，选择识别语言，在画面上拖出区域，再检查识别结果。OCR 处理的是像素，不会读取电脑文件或剪贴板。

首次识别可能需要加载语言资源，网络或资源不可用时可能失败。缩放、图像模糊、小字号和混合语言都会影响准确率，尤其应核对路径、数字、命令中的符号和密钥字符。

## 使用边界

剪贴板读取可能需要可信 HTTPS、浏览器授权或手动粘贴。敏感内容不要写进共享宏、截图和日志。是否可发送由账号输入权限决定；识别结果不会自动证明命令已执行或文件已修改。
