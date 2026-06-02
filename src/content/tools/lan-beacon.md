---
slug: lan-beacon
order: 5
featured: true
repo: https://github.com/szgenle/lan-beacon
title:
  zh: lan-beacon · 局域网在场广播库
  en: lan-beacon · Zero-config LAN presence broadcasting
summary:
  zh: 让桌面端零配置感知「我手机在不在工位」的轻量库。Android 端嵌入迷你 HTTP 健康端点（/v1/healthz）+ mDNS 注册，APK 体积增量约 50KB；只响应 RFC1918 私网请求，自动跟随 WiFi 变化重绑；附带 Godot 4.x 扫描插件。从 agentpost 中抽离，可作为「在场即授权」的轻量替代方案。
  en: A lightweight library that lets desktop apps know if your phone is on the same LAN — zero config. The Android side embeds a tiny HTTP /v1/healthz endpoint plus mDNS registration (~50 KB APK overhead), responds only to RFC1918 private networks, and auto-rebinds on WiFi changes. Ships with a Godot 4.x scanner add-on. Distilled from agentpost as a lightweight "presence = authorization" primitive.
tags: [Android, Kotlin, mDNS, NanoHTTPD, Godot, LAN, Presence]
platforms: [Android, Godot]
license: Apache-2.0
lang_stack: [Kotlin, NanoHTTPD, GDScript]
---

