---
title: "אפליקציה אחרת יכולה לפתוח את Organic Maps כדי להציג מקומות או לתכנן מסלול?"
description: "שימוש בקישורים עמוקים ובממשק התכנות החיצוני (API) להצגת מקומות, לחיפוש או לתכנון מסלול ב־Organic Maps מאפליקציה אחרת ב־Android או ב־iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["למפתחים"]
extra:
  order: 10
---

כן. אפליקציה אחרת יכולה להשתמש ב־API החיצוני כדי לפתוח את Organic Maps ולהציג מקום אחד או יותר, לבצע חיפוש או לתכנן מסלול. למשל, אפליקציית טיולים יכולה להציג עצירות מומלצות במפה. ב־Android אפליקציה יכולה לבקש ממך לבחור נקודה במפה ואז לקבל את הקואורדינטות שלה.

אפשר לנסות את [הדוגמאות האינטראקטיביות ל־API ולקישורים עמוקים באתר omaps.app/api](https://omaps.app/api). קוד לשילוב ואפליקציות לדוגמה זמינים ב־[organicmaps/api-ios](https://github.com/organicmaps/api-ios) עבור Swift ו־Objective-C וב־[organicmaps/api-android](https://github.com/organicmaps/api-android) עבור Java ו־Kotlin. ממשקי ה־API האלה פותחים את אפליקציית Organic Maps המותקנת במכשיר. כדי לשלב מפות באפליקציית Android יש להשתמש ב־[SDK](@/faq/developers/sdk/index.he.md).
