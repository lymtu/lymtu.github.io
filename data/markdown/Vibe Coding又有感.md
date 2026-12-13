slug: '331d2dc6b1f96463'
title: 'Vibe Coding又有感'
description: ''
createdAt: 1797150830069
updatedAt: null

=== meta ===

上一篇文章的结论有失偏颇，经过了使用专业 **文档驱动开发** 工具 [Spec kit](https://github.com/github/spec-kit) 开发的一周实践，我有了新的认识。

首先，我的文档规划很差，又懒得通过 `grill-me` 技能来让模型重新修改与分析哪些地方语义模糊，使最终功能细节脱离了我的掌控，没 harness 住。

其次，go的语法和写法问题，我在详细了解后才清楚，`interface` 是可以在调用模块声明的，我初次看的时候以为是代码规范问题，不过变量命名确实存在问题，装了 [cc-skills-golang](https://github.com/samber/cc-skills-golang) 后得到明显改善。

最后的最后，AI Coding 确实很强大，清晰的设计文档、项目规范文档（AGENTS.md 等）、优秀的技能和全面覆盖的功能测试，这一切的规范下，产物是完全可控的。

---

### SDD

> **SDD**：**Spec-Driven Development**，即**文档驱动开发**，是 **Google** 推荐的一种开发模式，它强调在开发过程中，通过编写详尽的文档来指导开发过程，从而提高开发效率和代码质量。

但是让人来写文档，并不可能考虑到所有情况，且人和各个模型的理解可能存在偏差，所以让模型来编写文档是个更好方案。

### Spec Kit

[Spec Kit Github 地址](https://github.com/github/spec-kit)

> Spec Kit 是一个开源工具套件，为 AI 编码助手提供结构化流程、可复用模板和有据可查的成果。 你可以从现成流程开始，按需定制，也可以引入自己的流程。

其主要 [流程](https://github.github.io/spec-kit/reference/agentic-sdd.html) 为：

```text
/speckit.constitution xxx  依据要求生成/更新项目规范文档(.spec/constitution.md)

-> /speckit.specify xxx    讲述功能介绍以及验收标准，不涉及技术实现，模型会生成/更新项目需求文档(spec.md)

-> /speckit.clarify xxx    如果发现 spec.md 中有偏差或遗漏，可以通过这个技能来说明，并让模型修正（plan之后也可以使用，如果涉及到技术实现，需要重新 plan）

-> /speckit.plan xxx       依据 spec.md 的功能介绍，以及本轮所述的技术选型，生成 plan.md ，以及调研文档等，作为依据

-> /speckit.checklist      依据 plan.md 生成 checklist.md，需要审核员（用户）对已有设计逐项进行审核，并给出反馈

-> /speckit.tasks          依据 plan.md 等文档生成执行任务单元与步骤

-> /speckit.analyze        对 spec.md, plan.md 和 tasks.md 进行综合分析，查找是否存在执行与设计上的偏差，并给出反馈

-> /speckit.implement      开始执行 tasks.md 中的任务单元

-> /speckit.converge       implement 结束后，进行综合分析，查找是否存在执行与设计上的偏差，并给出反馈，之后继续 implement，直到 converged 。
```

这一整个流程，都建议使用高能力模型，避免因为文档疏漏或测试不完全覆盖，导致十多轮 implement、converge 循环后仍不收敛。

### Grill Me

[Grill Me Skill.sh 地址](https://www.skills.sh/mattpocock/skills/grill-me)

> Relentless interviewing skill that stress-tests plans and designs through systematic questioning.

这是一个不错的技能，让模型问出它不清楚的方面，并记录供开发时参考，但要注意设计范围和细致程度，避免模型一直问个不停。

Antigravity 等 Agent 工具已将其内置，足以说明这个流程的强大。
