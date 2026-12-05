# game-hub

A personal index of my game projects, prototypes, and experiments.

## About

I use this repository to keep track of game ideas and the decisions behind them. Each game’s code belongs in its own repository.

## Projects

### WeChat mini-game

**In design / prototyping** · Unpublished

My first project is a casual WeChat mini-game. I’m still choosing a concept and working out what to test in the first playable prototype.

## Workflow

I design the game and set the goals for each prototype. Several AI tools help me write code and draft content. I test the results against those goals and decide which changes to accept.

## Roadmap

- Choose a casual game concept and write down the main question the prototype should answer.
- Build a small playable version to test that idea.
- Watch people try it and note where they get stuck.
- Revise the prototype and document what changed and why.

## Repository guide

- [Prototypes](prototypes/) — What each prototype tests and where to try it.
- [Design notes](docs/) — Design decisions and development logs.
- [Experiments](experiments/) — Focused tests, observations, and conclusions.
- [Records](records/) — Project selection notes and the project brief template.
- [Templates](templates/) — Shared files for new game repositories.

## About the author

I’m a software engineering student and indie developer. I’ve also published AI skills on WorkBuddy.

---

## 已立项游戏索引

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
