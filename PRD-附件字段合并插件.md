# 附件字段合并插件 - 产品需求文档 (PRD)

> **文档版本**：v1.0  
> **创建日期**：2026-01-08  
> **产品名称**：附件字段合并插件 (Attachment Merge Plugin)  
> **项目代号**：attachment-merge-plugin  
> **发布目标**：飞书多维表格插件市场  

---

## 📋 目录

1. [项目概述](#1-项目概述)
2. [产品定位](#2-产品定位)
3. [用户画像与场景](#3-用户画像与场景)
4. [功能需求](#4-功能需求)
5. [界面设计](#5-界面设计)
6. [技术方案](#6-技术方案)
7. [非功能需求](#7-非功能需求)
8. [国际化方案](#8-国际化方案)
9. [发布计划](#9-发布计划)
10. [风险评估](#10-风险评估)
11. [附录](#11-附录)

---

## 1. 项目概述

### 1.1 项目背景

本项目最核心的需求来源于**URL转附件的突破限制**场景。

在多维表格中，用户经常需要采集大量的图片链接（URL）。通过配置「字段捷径」，这些URL可以自动转换成附件格式的图片，极大地提高了采集效率。

然而，由于系统的资源限制，**单个「字段捷径」字段一次最多只能提取 5 个链接（即 5 张图片）**。当用户需要采集的图片数量超过 5 张（例如 10 张）时，目前唯一的变通方案是将链接拆分到两个或更多的「字段捷径」字段中（例如「链接提取A」和「链接提取B」）。

虽然这解决了采集问题，但导致了一个新的痛点：**同一组图片被分散到了不同的字段中**，无法在一个视图中完整查看、管理或下载。

此外，还有一些常规的合并场景：
- 合并来自不同阶段的文档（初稿附件 + 修订附件 → 全部文档）
- 整合不同来源的素材（产品图片 + 营销图片 → 所有图片）

因此，迫切需要一个工具能够将这些分散的附件字段（无论是因为技术限制拆分的，还是业务逻辑产生的）一键合并到同一个目标字段中。目前手动复制粘贴的方式效率极低，无法满足批量处理的需求。

### 1.2 解决方案

开发一个**边栏插件**，让用户能够：

- **一键选择**要合并的源字段和目标字段
- **批量处理**多条记录，无需逐条操作
- **智能去重**避免重复附件占用空间

### 1.3 为什么选择边栏插件而非字段捷径？

| 方案 | 字段捷径 | 边栏插件 ✅ |
|------|----------|-------------|
| 附件限制 | 硬性限制5个，单个10MB | 无限制 |
| 处理方式 | 需下载URL后重新上传 | 直接引用token，无需下载 |
| 适用场景 | 外部URL转附件 | 内部字段间数据操作 |
| 开发复杂度 | 较高（需处理URL格式） | 较低（直接操作对象） |

**结论**：边栏插件是合并附件字段的最佳技术方案。

---

## 2. 产品定位

### 2.1 产品愿景

> **让附件字段的合并操作像拖拽一样简单**

### 2.2 核心价值

| 价值点 | 说明 |
|--------|------|
| 🚀 **效率提升** | 批量处理替代手动操作，效率提升10倍+ |
| 🎯 **操作简单** | 选择字段 → 点击按钮 → 完成合并，3步搞定 |
| 🔒 **数据安全** | 使用token引用，不涉及附件的下载与上传 |
| 🧹 **智能去重** | 自动识别重复附件，避免冗余 |

### 2.3 产品边界

**包含功能（In Scope）**：
- ✅ 2~4个附件字段的合并（动态添加）
- ✅ 批量处理（选中记录/视图/全表）
- ✅ 按token去重
- ✅ 覆盖/追加两种写入模式
- ✅ 多语言支持（中/英/日）

**不包含功能（Out of Scope）**：
- ❌ 超过4个字段的合并
- ❌ 跨表格的附件合并
- ❌ 附件内容的编辑或修改
- ❌ 附件的去重预览（先展示再合并）

---

## 3. 用户画像与场景

### 3.1 目标用户

| 用户类型 | 特征 | 主要需求 |
|----------|------|----------|
| **项目管理员** | 使用多维表格管理项目进度 | 合并项目各阶段的交付物 |
| **内容运营** | 管理大量图片、视频素材 | 整合不同来源的素材库 |
| **HR人事** | 管理员工档案 | 合并入职资料与背调材料 |
| **产品经理** | 管理产品文档 | 汇总需求文档与设计稿 |

### 3.2 典型使用场景

#### 场景1：突破URL采集数量限制（核心场景）

> **背景**：用户需要采集商品详情图（通常10张+），但单个「字段捷径」限制只能转5张图。用户被迫建立了「采集字段1」（前5张）和「采集字段2」（后5张）两个字段。
> **痛点**：图片分散，无法一次性预览商品全貌。
> **目标**：通过插件将这两个提取字段的内容合并到「商品全图」字段中。
> **价值**：完美避开了原生功能的限制，实现了“无限数量”的图片自动采集与整合。

#### 场景2：项目交付物整合

> **背景**：项目管理表中有「阶段一交付物」和「阶段二交付物」两个字段。
> **目标**：项目结束时，将所有交付物合并到「全部交付物」字段进行归档。
> **操作**：选择两个源字段 → 选择目标字段 → 批量覆盖 → 完成。

#### 场景3：素材库去重整合

> **背景**：运营表中有「产品图」和「营销图」两个字段，其中好几张图是重复的。
> **目标**：将所有图片整合到「全部素材」字段，并自动去除重复图片，只保留一份。
> **需求**：利用Token去重功能，节省存储空间，保持数据整洁。

#### 场景4：部分记录处理

> **背景**：只需要处理筛选出的特定记录。
> **操作**：先在视图中筛选 → 选择「当前视图所有记录」处理范围。

---

## 4. 功能需求

### 4.1 功能清单

| 功能模块 | 功能点 | 优先级 | 状态 |
|----------|--------|--------|------|
| **字段选择** | F1. 源字段选择（2~4个，动态添加/删除） | P0 | 待开发 |
| | F2. 添加源字段按钮（最多4个） | P0 | 待开发 |
| | F3. 删除源字段按钮（最少2个） | P0 | 待开发 |
| | F4. 目标字段选择 | P0 | 待开发 |
| | F5. 字段选择校验（不可重复） | P0 | 待开发 |
| **处理选项** | F6. 处理范围选择 | P0 | 待开发 |
| | F7. 去重开关 | P0 | 待开发 |
| | F8. 写入模式（覆盖/追加） | P1 | 待开发 |
| **执行与反馈** | F9. 执行合并操作 | P0 | 待开发 |
| | F10. 进度显示 | P1 | 待开发 |
| | F11. 结果统计 | P1 | 待开发 |嗯
| | F12. 错误处理与提示 | P0 | 待开发 |

### 4.2 功能详细说明

#### F1-F5: 字段选择模块

**需求描述**：
- 自动获取当前表格中所有**附件类型**的字段
- 提供**2~4个**源字段选择器（动态添加/删除）
- 提供1个目标字段选择器
- 支持「一键新建目标字段」（附件类型），创建后自动选中为目标字段
- 默认显示2个源字段
- 支持点击「+」添加源字段（最多4个）
- 支持点击「×」删除源字段（最少保留2个）
- 校验规则：所有字段（源字段+目标字段）不能选择相同的字段

**交互规则**：
- 下拉框只显示附件类型字段
- 选择后实时校验，若重复则显示错误提示
- 字段列表需响应字段变更事件（新增/删除/重命名）
- 当源字段数量达到4个时，隐藏「添加」按钮
- 当源字段数量为2个时，隐藏「删除」按钮
- 目标字段区域提供「新建目标字段」按钮，创建失败需提示原因（如无权限）

**源字段数量限制**：
| 状态 | 添加按钮 | 删除按钮 |
|------|----------|----------|
| 2个源字段 | ✅ 显示 | ❌ 隐藏 |
| 3个源字段 | ✅ 显示 | ✅ 显示 |
| 4个源字段 | ❌ 隐藏 | ✅ 显示 |

**接口依赖**：
```typescript
// 获取所有附件类型字段
const attachmentFields = await table.getFieldMetaListByType<IAttachmentFieldMeta>(FieldType.Attachment);
```

---

#### F5: 处理范围选择

**需求描述**：
用户可以选择以下三种处理范围：

| 选项 | 说明 | 获取记录方式 |
|------|------|--------------|
| **仅选中的记录** | 处理用户当前选中的记录 | `selection.getRecordIds()` |
| **当前视图所有记录** | 处理当前视图（含筛选）的所有记录 | `view.getVisibleRecordIds()` |
| **整个表所有记录** | 处理整个表的所有记录 | `table.getRecordIdList()` |

**交互规则**：
- 使用单选按钮组
- 默认选择「仅选中的记录」
- 选择后显示预计处理记录数
- 预计处理记录数会随视图切换/选中变化/筛选变化自动刷新

---

#### F6: 去重开关

**需求描述**：
- 提供开关控件「去重相同附件」
- **默认开启**
- 去重规则：**按token去重**（最准确的判断依据）
- 追加模式下：仅对“新增的附件”去重，不删除目标字段里已有的附件

**去重算法**：
```typescript
function deduplicateByToken(attachments: IOpenAttachment[]): IOpenAttachment[] {
  const seen = new Set<string>();
  return attachments.filter(att => {
    if (seen.has(att.token)) {
      return false;
    }
    seen.add(att.token);
    return true;
  });
}
```

**技术说明**：
- `token` 是附件的唯一标识符
- 相同token表示同一个附件的引用
- 按token去重比按文件名+大小去重更准确

---

#### F7: 写入模式

**需求描述**：
- 提供开关控件「追加到目标字段」
- **默认关闭**（即默认覆盖模式）

| 模式 | 说明 | 适用场景 |
|------|------|----------|
| **覆盖模式** | 合并结果直接替换目标字段的内容 | 首次合并、需要重新生成 |
| **追加模式** | 合并结果追加到目标字段已有附件后面 | 增量合并、保留历史 |

**处理逻辑**：
```typescript
async function mergeAttachments(
  record: IRecord,
  field1: IOpenAttachment[],
  field2: IOpenAttachment[],
  targetField: IOpenAttachment[],
  options: { dedupe: boolean; append: boolean }
): IOpenAttachment[] {
  // 1. 合并源字段（新增部分）
  let merged = [...field1, ...field2];
  
  // 2. 追加模式：目标字段已有附件保持不变
  if (options.append) {
    if (options.dedupe) {
      const targetTokens = new Set(targetField.map(att => att.token));
      const seenNew = new Set<string>();
      merged = merged.filter(att => {
        if (targetTokens.has(att.token)) {
          return false;
        }
        if (seenNew.has(att.token)) {
          return false;
        }
        seenNew.add(att.token);
        return true;
      });
    }
    merged = [...targetField, ...merged];
    return merged;
  }
  
  // 3. 覆盖模式：对合并结果整体去重
  if (options.dedupe) {
    merged = deduplicateByToken(merged);
  }
  
  return merged;
}
```

---

#### F8: 执行合并操作

**需求描述**：
- 点击「开始合并」按钮执行操作
- 执行前进行校验（字段已选择、无重复）
- 使用批量API提升性能

**空值处理规则**：
- 空值视为空数组 `[]`
- 只要有一个源字段有值就正常合并
- 两个源字段都为空时，根据写入模式决定：
  - 覆盖模式：目标字段被清空
  - 追加模式：目标字段保持不变

**批量处理逻辑**：
```typescript
// 分批处理，每批50条记录
const BATCH_SIZE = 50;
const batches = chunk(recordIds, BATCH_SIZE);

for (const batch of batches) {
  const recordsToUpdate = await prepareBatchData(batch);
  await table.setRecords(recordsToUpdate);
  updateProgress(processed, total);
}
```

---

#### F9-F10: 进度显示与结果统计

**需求描述**：
- 处理过程中显示进度条和文字说明
- 完成后显示统计信息

**进度显示**：
```
正在处理... 45/100 (45%)
[████████████░░░░░░░░░░░░] 
```

**结果统计**：
```
✅ 合并完成！

处理总数：100 条记录
成功：98 条
失败：2 条

查看失败详情
- rec001：目标字段不可写
- rec045：网络错误
```

---

#### F11: 错误处理

**错误类型与提示**：

| 错误场景 | 提示信息 | 处理方式 |
|----------|----------|----------|
| 字段未选择 | "请选择源字段和目标字段" | 阻止执行 |
| 字段重复 | "源字段和目标字段不能相同" | 阻止执行 |
| 无记录可处理 | "当前范围内没有找到记录" | 阻止执行 |
| 字段被删除 | "字段已被删除，请重新选择" | 阻止执行 |
| 部分记录失败 | "有 X 条记录处理失败" | 继续处理其他记录，完成后可查看失败列表 |
| 网络错误 | "网络连接失败，请重试" | 允许重试 |
| 新建目标字段失败 | "创建目标字段失败：{原因}" | 阻止执行 |

---

## 5. 界面设计

### 5.1 整体布局

```
┌─────────────────────────────────────┐
│        附件字段合并                  │  ← 标题
├─────────────────────────────────────┤
│                                     │
│  📎 源字段选择                       │
│  ┌─────────────────────────┐       │
│  │ 源字段1            ▼        │       │
│  └─────────────────────────┘       │
│  ┌─────────────────────────┐       │
│  │ 源字段2            ▼        │  [×]  │  ← 删除按钮(≥3个时显示)
│  └─────────────────────────┘       │
│  ┌─────────────────────────┐       │
│  │ 源字段3 (可选)      ▼        │  [×]  │  ← 动态添加的字段
│  └─────────────────────────┘       │
│  ┌─────────────────────────┐       │
│  │ 源字段4 (可选)      ▼        │  [×]  │  ← 动态添加的字段
│  └─────────────────────────┘       │
│                                     │
│  [➕ 添加源字段]                      │  ← 最多4个，达到4个后隐藏
│                                     │
├─────────────────────────────────────┤
│                                     │
│  📁 目标字段                         │
│  ┌─────────────────────────────┐   │
│  │ 选择目标字段        ▼        │   │
│  └─────────────────────────────┘   │
│  [➕ 新建目标字段]                    │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  ⚙️ 处理选项                         │
│                                     │
│  处理范围：                          │
│  ○ 仅选中的记录                      │
│  ○ 当前视图所有记录                   │
│  ○ 整个表所有记录                     │
│                                     │
│  ─────────────────────────────────  │
│                                     │
│  [✓] 去重相同附件（按token）          │
│  [ ] 追加到目标字段                   │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │        🔀 开始合并           │   │  ← 主操作按钮
│  └─────────────────────────────┘   │
│                                     │
│  处理进度: 0/0                       │  ← 进度信息
│                                     │
└─────────────────────────────────────┘
```

### 5.2 源字段动态添加/删除交互

| 操作 | 行为 | 条件 |
|------|------|------|
| 点击「+ 添加源字段」 | 新增一个源字段选择器 | 当前< 4个源字段 |
| 点击字段行的「×」 | 删除该源字段选择器 | 当前> 2个源字段 |

**添加按钮状态**：
- 2个源字段时：显示「+ 添加源字段」
- 3个源字段时：显示「+ 添加源字段」
- 4个源字段时：隐藏「+ 添加源字段」

**删除按钮状态**：
- 2个源字段时：不显示删除按钮
- 3~4个源字段时：每个字段行右侧显示「×」删除按钮

### 5.3 状态变化

#### 5.3.1 初始状态
- 默认显示2个源字段选择器
- 所有下拉框显示提示文字（如"请选择附件字段"）
- 显示「+ 添加源字段」按钮
- 处理范围默认选中「仅选中的记录」
- 去重开关默认开启
- 追加开关默认关闭
- 按钮可点击

#### 5.3.2 校验错误状态
- 下拉框下方显示红色错误提示
- 按钮置灰，不可点击

#### 5.3.3 处理中状态
- 按钮变为加载状态（显示spinner）
- 进度区域显示实时进度
- 所有输入控件禁用

#### 5.3.4 完成状态
- 显示完成提示（Toast或内嵌提示）
- 若有失败，显示「查看失败详情」入口
- 所有控件恢复可用

### 5.4 交互细节

| 交互 | 行为 |
|------|------|
| 选择字段 | 下拉选择，选中后显示字段名称 |
| 点击「+ 添加」 | 新增一个源字段选择器 |
| 点击「×」删除 | 删除对应的源字段选择器 |
| 点击开始合并 | 校验 → 执行 → 显示进度 → 显示结果 |
| 处理中取消 | V1不支持取消，后续版本考虑 |

---

## 6. 技术方案

### 6.1 技术栈

| 层级 | 技术选型 | 说明 |
|------|----------|------|
| **UI框架** | UIBuilder | 官方推荐，快速构建表单类界面 |
| **开发语言** | TypeScript | 类型安全，提升开发效率 |
| **核心SDK** | @lark-base-open/js-sdk | 飞书多维表格官方SDK |
| **构建工具** | Vite | 快速构建，HMR支持 |

### 6.2 项目结构

```
attachment-merge-plugin/
├── src/
│   ├── runUIBuilder.tsx        # UIBuilder 主入口
│   ├── index.ts                # 应用入口
│   ├── types/                  # 类型定义
│   │   └── index.ts
│   ├── utils/                  # 工具函数
│   │   ├── merge.ts            # 合并逻辑
│   │   └── validation.ts       # 校验逻辑
│   └── i18n/                   # 国际化资源
│       ├── index.ts            # i18n入口
│       ├── zh-CN.json          # 中文
│       ├── en-US.json          # 英文
│       └── ja-JP.json          # 日文
├── public/
│   └── icon.png                # 插件图标
├── dist/                       # 构建产物
├── package.json
├── tsconfig.json
├── vite.config.js
└── README.md
```

### 6.3 核心API使用

```typescript
import { bitable, FieldType, IAttachmentFieldMeta, IOpenAttachment } from '@lark-base-open/js-sdk';

// 1. 获取当前表格
const table = await bitable.base.getActiveTable();

// 2. 获取所有附件类型字段
const attachmentFields = await table.getFieldMetaListByType<IAttachmentFieldMeta>(FieldType.Attachment);
// 返回: [{ id: 'fld***', name: '附件1', type: 17 }, ...]

// 3. 获取记录ID列表（根据处理范围）
// 方式A: 选中的记录
const selection = await bitable.base.getSelection();
const selectedRecordIds = selection.recordIds;

// 方式B: 当前视图所有记录
const view = await table.getActiveView();
const viewRecordIds = await view.getVisibleRecordIdList();

// 方式C: 整个表所有记录
const allRecordIds = await table.getRecordIdList();

// 4. 获取附件字段值
const field1 = await table.getField<IAttachmentField>(fieldId1);
const attachments1 = await field1.getValue(recordId);
// 返回: [{ token: 'xxx', name: 'file.pdf', size: 1024, type: 'application/pdf' }, ...]

// 5. 设置附件字段值
await field1.setValue(recordId, mergedAttachments);

// 6. 批量设置（推荐，性能更好）
await table.setRecords([
  { recordId: 'rec1', fields: { [targetFieldId]: mergedAttachments1 } },
  { recordId: 'rec2', fields: { [targetFieldId]: mergedAttachments2 } },
  // ...
]);
```

### 6.4 核心业务逻辑

#### 6.4.1 合并函数

```typescript
/**
 * 合并选项接口
 */
interface MergeOptions {
  deduplicate: boolean;  // 是否去重
  appendMode: boolean;   // 是否追加模式
}

/**
 * 合并多个附件数组（支持2~4个源字段）
 * @param sourceAttachments 源字段的附件数组列表（2~4个）
 * @param targetAttachments 目标字段已有附件（追加模式使用）
 * @param options 合并选项
 * @returns 合并后的附件数组
 */
function mergeAttachments(
  sourceAttachments: (IOpenAttachment[] | null | undefined)[],
  targetAttachments: IOpenAttachment[] | null | undefined,
  options: MergeOptions
): IOpenAttachment[] {
  // 空值处理：null/undefined 视为空数组
  const target = targetAttachments || [];
  
  // 合并所有源字段的附件（新增部分）
  let merged: IOpenAttachment[] = [];
  for (const sourceAtt of sourceAttachments) {
    const arr = sourceAtt || [];
    merged = [...merged, ...arr];
  }
  
  // 追加模式：保留目标字段已有附件，仅对新增部分去重
  if (options.appendMode) {
    if (options.deduplicate) {
      const targetTokens = new Set(target.map(att => att.token));
      const seenNew = new Set<string>();
      merged = merged.filter(att => {
        if (targetTokens.has(att.token)) {
          return false;
        }
        if (seenNew.has(att.token)) {
          return false;
        }
        seenNew.add(att.token);
        return true;
      });
    }
    return [...target, ...merged];
  }
  
  // 覆盖模式：对合并结果整体去重
  if (options.deduplicate) {
    merged = deduplicateByToken(merged);
  }
  
  return merged;
}

/**
 * 按token去重
 */
function deduplicateByToken(attachments: IOpenAttachment[]): IOpenAttachment[] {
  const seen = new Set<string>();
  return attachments.filter(att => {
    if (seen.has(att.token)) {
      return false;
    }
    seen.add(att.token);
    return true;
  });
}
```

#### 6.4.2 批量处理函数

```typescript
interface ProcessResult {
  total: number;
  success: number;
  failed: number;
  errors: Array<{ recordId: string; error: string }>;
}

/**
 * 批量处理记录
 * @param table 表格对象
 * @param recordIds 记录ID列表
 * @param sourceFieldIds 源字段ID列表（2~4个）
 * @param targetFieldId 目标字段ID
 * @param options 合并选项
 * @param onProgress 进度回调
 */
async function processBatch(
  table: ITable,
  recordIds: string[],
  sourceFieldIds: string[],  // 支持2~4个源字段
  targetFieldId: string,
  options: MergeOptions,
  onProgress: (current: number, total: number) => void
): Promise<ProcessResult> {
  const BATCH_SIZE = 50;
  const result: ProcessResult = { total: recordIds.length, success: 0, failed: 0, errors: [] };
  
  // 分批处理
  for (let i = 0; i < recordIds.length; i += BATCH_SIZE) {
    const batch = recordIds.slice(i, i + BATCH_SIZE);
    
    try {
      // 获取该批次的记录数据
      const records = await table.getRecordsByIds(batch);
      
      // 准备更新数据
      const updates = records.map(record => {
        // 获取所有源字段的附件
        const sourceAttachments = sourceFieldIds.map(
          fieldId => record.fields[fieldId] as IOpenAttachment[] || []
        );
        
        // 获取目标字段已有附件
        const targetAttachments = record.fields[targetFieldId] as IOpenAttachment[] || [];
        
        // 执行合并
        const merged = mergeAttachments(sourceAttachments, targetAttachments, options);
        
        return {
          recordId: record.recordId,
          fields: { [targetFieldId]: merged }
        };
      });
      
      // 批量更新
      await table.setRecords(updates);
      result.success += batch.length;
    } catch (error) {
      result.failed += batch.length;
      result.errors.push({ recordId: batch[0], error: String(error) });
    }
    
    // 更新进度
    onProgress(Math.min(i + BATCH_SIZE, recordIds.length), recordIds.length);
  }
  
  return result;
}
```

---

## 7. 非功能需求

### 7.1 性能要求

| 指标 | 要求 | 实现方案 |
|------|------|----------|
| 响应时间 | 点击按钮后1秒内开始处理 | 异步执行 |
| 批量处理 | 支持1000+条记录 | 分批处理，每批50条 |
| 内存占用 | 不超过100MB | 流式处理，不一次性加载所有数据 |

### 7.2 兼容性要求

| 环境 | 支持版本 |
|------|----------|
| 飞书客户端 | 最新版本 |
| 浏览器 | Chrome 80+, Safari 14+, Firefox 75+ |
| 移动端 | 不支持（边栏插件仅限桌面端） |

### 7.3 用户体验

| 方面 | 要求 |
|------|------|
| **主题适配** | 支持浅色/深色主题自动切换 |
| **加载状态** | 所有异步操作都有加载指示 |
| **错误反馈** | 错误信息清晰、操作指引明确 |
| **操作确认** | 批量操作前无需二次确认（可撤销） |

---

## 8. 国际化方案

### 8.1 支持语言

| 语言 | 代码 | 优先级 |
|------|------|--------|
| 简体中文 | zh-CN | P0 |
| English | en-US | P0 |
| 日本語 | ja-JP | P0 |

### 8.2 文案示例

```json
// zh-CN.json
{
  "title": "附件字段合并",
  "sourceFieldsSection": "源字段选择",
  "sourceField": "源字段 {index}",
  "addSourceField": "+ 添加源字段",
  "removeSourceField": "删除",
  "targetField": "目标字段",
  "selectField": "请选择附件字段",
  "processScope": "处理范围",
  "scopeSelected": "仅选中的记录",
  "scopeView": "当前视图所有记录",
  "scopeAll": "整个表所有记录",
  "deduplicateOption": "去重相同附件（按token）",
  "appendOption": "追加到目标字段",
  "startMerge": "开始合并",
  "processing": "正在处理...",
  "progress": "处理进度：{current}/{total}",
  "complete": "合并完成！",
  "resultSuccess": "成功：{count} 条",
  "resultFailed": "失败：{count} 条",
  "errorFieldNotSelected": "请选择源字段和目标字段",
  "errorFieldDuplicate": "字段不能重复选择",
  "errorNoRecords": "当前范围内没有找到记录",
  "errorMaxSourceFields": "最多支持 4 个源字段",
  "errorMinSourceFields": "至少需要 2 个源字段"
}
```

```json
// en-US.json
{
  "title": "Merge Attachment Fields",
  "sourceFieldsSection": "Source Fields",
  "sourceField": "Source Field {index}",
  "addSourceField": "+ Add Source Field",
  "removeSourceField": "Remove",
  "targetField": "Target Field",
  "selectField": "Select attachment field",
  "processScope": "Process Scope",
  "scopeSelected": "Selected records only",
  "scopeView": "All records in current view",
  "scopeAll": "All records in table",
  "deduplicateOption": "Deduplicate attachments (by token)",
  "appendOption": "Append to target field",
  "startMerge": "Start Merge",
  "processing": "Processing...",
  "progress": "Progress: {current}/{total}",
  "complete": "Merge Complete!",
  "resultSuccess": "Success: {count}",
  "resultFailed": "Failed: {count}",
  "errorFieldNotSelected": "Please select source and target fields",
  "errorFieldDuplicate": "Fields cannot be selected more than once",
  "errorNoRecords": "No records found in current scope",
  "errorMaxSourceFields": "Maximum 4 source fields allowed",
  "errorMinSourceFields": "At least 2 source fields required"
}
```

```json
// ja-JP.json
{
  "title": "添付フィールドの統合",
  "sourceFieldsSection": "ソースフィールド",
  "sourceField": "ソースフィールド {index}",
  "addSourceField": "+ ソースフィールドを追加",
  "removeSourceField": "削除",
  "targetField": "ターゲットフィールド",
  "selectField": "添付フィールドを選択",
  "processScope": "処理範囲",
  "scopeSelected": "選択したレコードのみ",
  "scopeView": "現在のビューのすべてのレコード",
  "scopeAll": "テーブルのすべてのレコード",
  "deduplicateOption": "重複添付ファイルを除外（トークン別）",
  "appendOption": "ターゲットフィールドに追加",
  "startMerge": "統合開始",
  "processing": "処理中...",
  "progress": "進行状況：{current}/{total}",
  "complete": "統合完了！",
  "resultSuccess": "成功：{count}件",
  "resultFailed": "失敗：{count}件",
  "errorFieldNotSelected": "ソースフィールドとターゲットフィールドを選択してください",
  "errorFieldDuplicate": "フィールドは重複して選択できません",
  "errorNoRecords": "現在の範囲にレコードが見つかりません",
  "errorMaxSourceFields": "ソースフィールドは最大4つまでです",
  "errorMinSourceFields": "ソースフィールドは最低2つ必要です"
}
```

---

## 9. 发布计划

### 9.1 开发里程碑

| 阶段 | 内容 | 预计工时 |
|------|------|----------|
| **M1: 项目初始化** | 项目搭建、依赖安装、基础结构 | 2h |
| **M2: 核心功能开发** | 字段选择、合并逻辑、批量处理 | 6h |
| **M3: UI完善** | 进度显示、错误处理、交互优化 | 3h |
| **M4: 国际化** | 三语言支持 | 2h |
| **M5: 测试与优化** | 功能测试、性能优化、bug修复 | 3h |
| **M6: 发布准备** | 文档编写、发布材料准备 | 2h |
| **合计** | | **18h** |

### 9.2 发布材料清单

根据飞书插件市场要求，需要准备：

| 材料 | 说明 | 状态 |
|------|------|------|
| 插件图标 | 256x256 PNG | 待制作 |
| 插件名称 | 中英日三语 | 待定 |
| 插件描述 | 200字以内，三语 | 待撰写 |
| 使用说明 | 包含截图的详细说明 | 待撰写 |
| 隐私政策 | 如需要 | 待确认 |

### 9.3 版本规划

| 版本 | 功能范围 | 计划时间 |
|------|----------|----------|
| **v1.0** | 核心功能：2~4个字段动态合并、批量处理、去重 | 本次发布 |
| **v1.1** | 优化：处理中可取消、性能优化、记住上次配置 | 后续迭代 |
| **v2.0** | 增强：合并预览、更多去重策略选项 | 后续迭代 |

---

## 10. 风险评估

### 10.1 技术风险

| 风险 | 概率 | 影响 | 应对措施 |
|------|------|------|----------|
| 附件数量上限 | 中 | 高 | 实测验证，添加预警提示 |
| 大量记录处理超时 | 中 | 中 | 分批处理，每批50条 |
| SDK API变更 | 低 | 高 | 关注官方更新日志 |

### 10.2 产品风险

| 风险 | 概率 | 影响 | 应对措施 |
|------|------|------|----------|
| 用户误操作覆盖数据 | 中 | 高 | 提供追加模式选项 |
| 功能不满足用户需求 | 低 | 中 | 收集反馈，持续迭代 |

### 10.3 待验证项

- [ ] 单个附件字段的附件数量上限
- [ ] 批量setRecords的单次最大记录数
- [ ] 不同附件类型（图片/文档/视频）的处理差异

---

## 11. 附录

### 11.1 术语表

| 术语 | 解释 |
|------|------|
| **Token** | 附件的唯一标识符，用于引用已上传的文件 |
| **IOpenAttachment** | 飞书SDK中附件对象的类型定义 |
| **UIBuilder** | 飞书多维表格官方提供的UI构建工具 |
| **边栏插件** | 在多维表格右侧边栏运行的插件类型 |

### 11.2 参考资料

- [飞书多维表格 Base JS SDK 文档](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/bitable/development-guide/overview)
- [UIBuilder 开发指南](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/bitable/plugin-guide/plugin-develop/use-ui-builder)
- [插件发布指南](https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/bitable/plugin-guide/plugin-management/publish)

### 11.3 更新日志

| 日期 | 版本 | 更新内容 | 作者 |
|------|------|----------|------|
| 2026-01-08 | v1.0 | 初始版本，完成全部需求定义 | - |

---

**文档状态**：✅ 已完成  
**下一步**：开始项目初始化与开发
