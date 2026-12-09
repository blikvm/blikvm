# Paste and text extraction

## Type through keyboard emulation

Choose **Paste** in the toolbar, enter text and send it as directed. First test a short passage in an editor, checking keyboard layout and line breaks before real commands.

Text arrives as keyboard events, not clipboard sharing or file upload. Layout, input method, focus and supported character conversion affect results; arbitrary Unicode input is not guaranteed. Long text takes time to type. Keep focus and observe task state.

## When does Paste require target setup?

English letters, digits, and punctuation available on the current keyboard layout can be pasted directly. Match the layout in BliKVM to the target keyboard layout. No commands or registry changes are needed on the target. The same applies to accented letters the layout can type directly.

Characters the layout cannot type directly, such as Chinese characters, Japanese kana and kanji, and some accented letters, require Unicode input through the Windows or Linux method below. The character and keyboard layout determine whether setup is needed.

1. Open **Paste** in the BliKVM console. Set **Remote OS** to the target computer's actual OS (Windows or Linux) and select the keyboard layout currently in use on that computer.
2. Configure the **target computer** as shown below. If a Japanese input method is active, switch it to Latin input first.
3. Focus a text editor on the target and send a short sample such as `中文テスト`. Check the characters before sending longer text.

| Target OS | Setup and verification |
| --- | --- |
| Windows | In the target user's registry, set the string value (`REG_SZ`) `EnableHexNumpad` to `1` under `HKEY_CURRENT_USER\Control Panel\Input Method`. Sign out and back in. BliKVM sends Alt + numpad plus and the hexadecimal code for characters unavailable on the selected layout. |
| Linux | Use a desktop application that supports `Ctrl+Shift+U` Unicode input. In the target application, press `Ctrl+Shift+U`, type `4e2d`, and press Space. If the application inserts 中, it supports this input method. |

With **Remote OS** set to **Not set**, Paste uses the keys available in the selected layout. If you see digits or symbols or trigger a shortcut, check the target configuration, application support, and keyboard layout.

## Extract text from the picture

Choose **Text Extraction**, select the recognition language, drag an area and review the result. OCR processes pixels rather than reading files or the computer's clipboard.

First use may load language resources and fail if resources or network are unavailable. Scaling, blur, small fonts and mixed languages reduce accuracy. Check paths, numbers, command punctuation and key characters carefully.

## Limitations

Clipboard access may need trusted HTTPS, browser permission or manual paste. Keep sensitive content out of shared macros, screenshots and logs. Sending requires input permission. Recognized text does not prove a command executed or a file changed.
