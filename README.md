# game-hub

小游戏总索引仓。这里不放游戏代码，只放索引、共用模板、选品与立项记录。

## 游戏索引

状态取值：`验证中`（网页原型）／`开发中`／`已上线`／`暂停`／`放弃`

| 名字 | 状态 | 仓库 | 平台 |
|---|---|---|---|
| （尚无立项） | — | — | — |

## 目录

- [templates/](templates/)：开新游戏仓时复制的模板
- [records/selection.md](records/selection.md)：选品记录
- [records/charter-template.md](records/charter-template.md)：立项记录模板

## 开新游戏仓的清单

1. 单独建仓（Private）。不用 monorepo，不用 git submodule。
2. 把 `templates/.claude/` 和 `templates/CLAUDE.md` 复制到新仓根目录。
3. 用 `templates/game-README.md` 做新仓 README，顶部链回本仓。
4. 在上面的索引表加一行，链到新仓。
5. 给新仓打 topic：平台一个（如 `wechat-minigame`），阶段一个（如 `prototype`）。阶段变了同步改 topic 和索引状态。
6. 复制 `records/charter-template.md` 为 `records/charter-<游戏名>.md` 并填写。
