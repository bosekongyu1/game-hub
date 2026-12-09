# game-hub

I’m an indie developer making small games. My first project here is a casual mini-game for WeChat.

## Projects

### WeChat mini-game

**In design / prototyping** · Unpublished

I’m choosing a concept from my [shortlist](records/selection.md). For the first playable prototype, I want to find out whether someone can figure out what to do without my help and whether they choose to play again.

The [project brief template](records/charter-template.md) includes a place to define what a successful test would look like and when to set the idea aside.

### Starry Chess

**Live — v1.5.2** · Playable in the browser

3D chess where every piece has its own action timeline — no turns. Full standard rules on the real
4096 px *Starry Night* scan, whose paint flows along its own brushstrokes. The sky stays pinned to the
screen while the board orbits freely — 360° around, 8°–85° up and down.
Five expedition nights, twelve lessons, ten languages.

Play: [bosekongyu1.github.io/starry-chess](https://bosekongyu1.github.io/starry-chess/) ·
Repository: [bosekongyu1/starry-chess](https://github.com/bosekongyu1/starry-chess)

## Workflow

I design the game and decide what each prototype needs to test. I use several AI tools to help write code and draft content. I review their suggestions, test the changes against the design, and decide what to keep.

## Roadmap

1. Choose one concept and complete its project brief.
2. Build a playable prototype around the simplest version of the idea.
3. Watch people try it and record where they hesitate or ask for help.
4. Use those observations to revise the design or try a different concept.

## About

Each game’s code belongs in its own repository. This hub is where I track design decisions, link to prototypes, and record what I learn from testing.

| Folder | Purpose |
| --- | --- |
| [Prototypes](prototypes/) | What each playable version tests, with links when available |
| [Design notes](docs/) | Design decisions, open questions, and development logs |
| [Experiments](experiments/) | What changed between tests and what I learned |
| [Records](records/) | Concept selection and project briefs |
| [Templates](templates/) | Shared starting files for individual game repositories |

## About the author

I’m a software engineering student and indie developer. I’ve also published AI skills on WorkBuddy.

---

<details>
<summary>项目管理记录（中文）· 已立项游戏索引与开仓清单</summary>

## 已立项游戏索引

状态取值：`验证中`（网页原型）／`开发中`／`已上线`／`暂停`／`放弃`

| 名字 | 状态 | 仓库 | 平台 |
|---|---|---|---|
| 星夜弈 / Starry Chess | 已上线（v1.5.2） | https://github.com/bosekongyu1/starry-chess | Web |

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

</details>
