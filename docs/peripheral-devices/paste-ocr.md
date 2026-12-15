# Paste and text extraction

<iframe
  style={{display: 'block', width: '100%', maxWidth: '560px', aspectRatio: '16 / 9', height: 'auto', border: 0}}
  src="https://www.youtube.com/embed/QOUouYp_PYw?si=fyI5WXTbDqEgKnZK"
  title="BliKVM multilingual paste and emoji demo on YouTube"
  loading="lazy"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>

## Type through keyboard emulation

Choose **Paste** in the toolbar, enter text and send it as directed. First test a short passage in an editor, checking keyboard layout and line breaks before real commands.

Text arrives as keyboard events, not clipboard sharing or file upload. Layout, input method, focus and supported character conversion affect results; arbitrary Unicode input is not guaranteed. Long text takes time to type. Keep focus and observe task state.

## When does Paste require target setup?

English letters, digits, and punctuation available on the current keyboard layout can be pasted directly. Match the layout in BliKVM to the target keyboard layout. No commands or registry changes are needed on the target. The same applies to accented letters the layout can type directly.

For characters outside the layout, such as Chinese or Japanese text, choose the target system under **Paste → Remote OS**. **Not set** sends only characters available on the current layout.

Follow the steps on the **target computer**. No BliKVM client installation is required. After setup, send `中文テスト` to a text editor on the target before sending longer text.

### Windows

Choose **Windows** in BliKVM and match the target keyboard layout. Switch any active input method to Latin input.

Open PowerShell or Command Prompt as the signed-in target user. Check and record the original value. A missing key or value usually means this setting has never been configured.

```powershell
reg.exe query "HKCU\Control Panel\Input Method" /v EnableHexNumpad
```

Skip setup if the result already shows `REG_SZ    1`. Otherwise, enable hexadecimal input with Alt and the numeric keypad plus key.

```powershell
reg.exe add "HKCU\Control Panel\Input Method" /v EnableHexNumpad /t REG_SZ /d 1 /f
```

Save your work, **sign out of Windows and sign back in**, then test Paste.

To undo the change, restore the original value if one existed. Run the following command only if the value was originally absent. Sign out and back in again.

```powershell
reg.exe delete "HKCU\Control Panel\Input Method" /v EnableHexNumpad /f
```

### macOS

1. Choose **Mac** in BliKVM. The keyboard layout locks to **English (US)** automatically.
2. On the Mac, open **System Settings → Keyboard → Text Input → Edit**. You can also open Keyboard settings from Terminal.

```bash
open 'x-apple.systempreferences:com.apple.Keyboard-Settings.extension'
```

Click **+**, search for **Unicode Hex Input** and add it. Then **select Unicode Hex Input** from the input menu in the menu bar. Adding it alone does not activate it.

In TextEdit, hold `Option`, type `4e2d` and release `Option`. You should see 中. Switch back to your usual input source after pasting to restore any affected Option shortcuts.

### Linux

Choose **Linux** in BliKVM and match the target keyboard layout. No setup command is usually needed. Support depends on the application and input method.

In the target application, press and release `Ctrl+Shift+U`, type `4e2d` and press Space. If 中 appears, try Paste. If digits appear or a shortcut fires, check the layout or try an editor that supports this input method.

## Extract text from the picture

Choose **Text Extraction**, select the recognition language, drag an area and review the result. OCR processes pixels rather than reading files or the computer's clipboard.

First use may load language resources and fail if resources or network are unavailable. Scaling, blur, small fonts and mixed languages reduce accuracy. Check paths, numbers, command punctuation and key characters carefully.

## Limitations

Clipboard access may need trusted HTTPS, browser permission or manual paste. Keep sensitive content out of shared macros, screenshots and logs. Sending requires input permission. Recognized text does not prove a command executed or a file changed.
