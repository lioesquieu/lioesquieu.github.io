---
slug: cmdseal
order: 2
featured: true
repo: https://github.com/szgenle/cmdseal
title:
  zh: cmdseal · AI Agent 时代的能力门卡
  en: cmdseal · Capability gateway for AI agents
summary:
  zh: 把「命令模板 + 机密」封装成一个只能执行该命令的 macOS 独立二进制。让 AI Agent 或脚本拥有调用敏感命令的能力，却拿不到机密本身。基于 AEAD + keychain ACL + cdhash 绑定。
  en: Turn "command template + secret values" into a standalone macOS binary that can only run the command it was sealed with — without ever revealing the secret. Built on AEAD, keychain ACL and cdhash binding.
tags: [macOS, Security, AEAD, Keychain, CLI]
platforms: [macOS]
lang_stack: [C, Python, PySide6]
---
