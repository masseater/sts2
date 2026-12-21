# sts2

![sts2 logo](.github/logo.svg)

Mods for [Slay the Spire 2](https://store.steampowered.com/app/2868840/Slay_the_Spire_2/) and an [MCP](https://modelcontextprotocol.io) server that lets an AI agent play the game inside a virtual machine, so that a mod can be checked in the real game. The mods are built from this source and uploaded to the Steam Workshop by their author.

## Mods

MapDrawUndo undoes your own strokes on the map one at a time with Ctrl+Z (Cmd+Z on Mac). One pass of the eraser counts as one stroke, and teammates who also run the mod see the stroke disappear on their screen.

PeerSelectionHud shows, on the left of the screen in multiplayer, which screen each teammate is on, which card, relic or potion they point at, and where they voted on the map. It reads only data the game already synchronizes, so it works without the mod on the teammates' side.

MyFirstMod is the template sample that adds a card, a relic and a power. AgentBridge is the mod through which the MCP server reads the game state and presses its buttons.

None of the mods has been verified against a game update. When an update changes the classes of the game, the patches stop applying and the mod has to be rebuilt against the new version.

## Play with an agent

The MCP server `sts2` lets an agent try a mod in the real game without a person at the keyboard. `sts2_start` builds the mods and starts the game, `sts2_state` returns the screen, the run, the combat and the controls that can be pressed, `sts2_act` performs one action, `sts2_screenshot` returns a PNG, `sts2_logs` returns the end of the game log, and `sts2_stop` closes the game. The server reads and presses through AgentBridge.

The server is made for the author's setup and does not run anywhere else: it reaches a Windows PC with `ssh win` and runs the game in a virtual machine named `sts2-dev` on it. The `.mcp.json` of this repository registers it for [Claude Code](https://code.claude.com/docs).

## Build a mod

Build on a PC that has the game installed through Steam. Install [MegaDot 4.5.1](https://megadot.megacrit.com/) (MegaCrit's build of the [Godot](https://godotengine.org) engine) and [Vite+](https://viteplus.dev), then subscribe to [BaseLib](https://steamcommunity.com/sharedfiles/filedetails/?id=3737335127) on the Steam Workshop. On a Mac, `curl -fsSL https://megadot.megacrit.com/install.sh | sh` installs MegaDot.

Copy `local.props.example` to `local.props` in the directory that holds the `mods` folder and set `GodotPath`, and `Sts2Path` when the game is not in its default location. A Mac with the default install needs neither. Then run `vp install` at the root of this repository, which also installs the .NET SDK 11.0.101 that `global.json` pins (the mods themselves target net9.0), and the following in the directory that holds the `mods` folder.

```sh
vp run build                      # every mod
vp run build mods/MapDrawUndo     # one mod
vp run publish mods/MyFirstMod    # also exports the .pck and copies it to workshop/
vp run new-mod NewModName         # creates a mod in mods/ and workshop/ from the template
```

The build has worked when the mod appears under Mod Settings in the game. To upload a mod, run `./ModUploader upload -w workshop/<Mod>` of MegaCrit's [sts2-mod-uploader](https://github.com/megacrit/sts2-mod-uploader) after `vp run publish mods/<Mod>`.

To write a mod, start from the [ModTemplate-StS2 wiki](https://github.com/Alchyr/ModTemplate-StS2/wiki), [BaseLib](https://github.com/Alchyr/BaseLib-StS2), the [Slay the Spire 2 Modding Tutorial](https://fresh-milkshake.github.io/Modding-Tutorial/) and the [modding tutorials on wiki.gg](https://slaythespire.wiki.gg/wiki/Slay_the_Spire_2:Modding_Tutorials). The most reliable reference for the game code is `sts2.dll` itself, opened in a decompiler such as [ILSpy](https://github.com/icsharpcode/ILSpy).
