# 计算机导论期末复习刷题网站

一个纯静态、无后端的刷题网站，可直接发布到 **GitHub Pages**。  
页面品牌：CARRY / CarryEducate。

> 在线访问：https://carry-ing.github.io/computer-intro-quiz/

## 功能

- **章节练习**：按模块、题型筛选，随机顺序练习。题型下拉框只显示当前模块实际存在的题型；切换模块时，如果原题型在新模块中不存在，会自动回到“全部题型”。
- **模拟考试**：严格按 39 题 / 100 分结构组卷：
  - 单项选择 15 × 1 = 15 分
  - 多项选择 5 × 2 = 10 分
  - 判断 11 × 1 = 11 分
  - 综合题 4 × 8 = 32 分
  - 应用题 4 × 8 = 32 分
- **客观题自动批改**：单选、多选、判断提交后立即显示对错和解析。
- **主观题自评**：综合题、应用题写完后，可分别点击：
  - 查看参考答案
  - 查看评分要点
  - 查看解析
  - 再根据评分要点给自己打 0～8 分
- **错题本**：答错的客观题自动加入；主观题可手动加入；错题可重做。
- **学习记录**：错题本、客观题正确率、最近模考成绩保存在浏览器 `localStorage`。
- **响应式**：手机和电脑均可使用。

## 题库规模

当前题库共 **74 题**：

| 题型 | 数量 | 单题分值 | 用途 |
|---|---:|---:|---|
| 单项选择题 | 30 | 1 | 模考抽 15 题 |
| 多项选择题 | 12 | 2 | 模考抽 5 题 |
| 判断题 | 20 | 1 | 模考抽 11 题 |
| 综合题 | 6 | 8 | 模考抽 4 题，自评 |
| 应用题 | 6 | 8 | 模考抽 4 题，自评 |

> 题库根据两份总复习 PPT 整理，**不是官方题库**，仅供复习参考。正式考试前请和老师/课程通知核对范围。

## 本地预览

不需要安装依赖，直接双击 `index.html` 即可使用。

也可以启动一个本地静态服务器（可选）：

```bash
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

## 发布到 GitHub Pages

1. 在 GitHub 新建一个仓库（例如 `computer-intro-quiz`）。
2. 把本文件夹里的**所有内容**上传到仓库根目录，保证 `index.html` 在根目录：
   ```text
   index.html
   app.js
   questions.js
   styles.css
   assets/carry-logo.png
   README.md
   .nojekyll
   ```
3. 打开仓库 **Settings → Pages**。
4. **Build and deployment** 选择：
   - Source：`Deploy from a branch`
   - Branch：`main`
   - Folder：`/ (root)`
5. 保存后等待 1～2 分钟，访问：
   ```text
   https://<你的GitHub用户名>.github.io/<仓库名>/
   ```
6. 更新题库后重新提交 `questions.js` 即可，无需重新构建。

也可以使用命令行：

```bash
git init
git add .
git commit -m "Add computer introduction quiz site"
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/<仓库名>.git
git push -u origin main
```

## 修改题库

题库文件是 `questions.js`，结构如下：

```js
window.QUIZ_DATA = {
  meta: {
    exam: {
      single: { count: 15, score: 1 },
      multiple: { count: 5, score: 2 },
      judge: { count: 11, score: 1 },
      comprehensive: { count: 4, score: 8 },
      application: { count: 4, score: 8 }
    },
    modules: [
      { id: "ch1", name: "第1章 计算工具与计算科学" }
    ]
  },
  questions: [
    {
      id: "s01",
      type: "single",          // single / multiple / judge / comprehensive / application
      moduleId: "ch1",
      score: 1,
      difficulty: 1,
      stem: "题干……",
      options: ["A", "B", "C", "D"],
      answer: 1,               // 单选：索引；多选：索引数组；判断：true/false
      explanation: "解析……"
    }
  ]
};
```

主观题（`comprehensive` / `application`）额外需要：

```js
{
  id: "c01",
  type: "comprehensive",
  moduleId: "ch1",
  score: 8,
  stem: "题干……",
  reference: "参考答案，可用 \\n 换行……",
  rubric: [
    { text: "评分点一", points: 3 },
    { text: "评分点二", points: 5 }
  ],
  explanation: "答题思路……"
}
```

注意：

- 每道主观题的 `rubric` 分值之和应等于该题 `score`。
- 模拟考试需要至少：单选 15、多选 5、判断 11、综合 4、应用 4。
- 单选题 `answer` 是选项索引（从 0 开始）。
- 多选题 `answer` 是索引数组，例如 `[0, 2, 3]`。
- 判断题 `answer` 是布尔值 `true` 或 `false`。

## 判分规则

- 单选：选对得 1 分。
- 判断：判断正确得 1 分。
- 多选：**当前按“全部选对得 2 分，少选、错选均不得分”处理**。  
  如果你们老师采用“少选给部分分”的规则，需要修改 `app.js` 中的 `isCorrectObjective` 函数，并同步修改页面上的规则说明。
- 综合题、应用题：不自建自动判分，按参考答案和评分要点**自评**。未自评按 0 分计。

## 数据与限制

- 没有服务器、没有登录、没有账号体系。
- 错题本、统计、最近模考记录存在当前浏览器的 `localStorage` 中；换设备或清理浏览器数据后不会同步。
- 所有题目和答案都在 `questions.js` 中，静态网站的答案无法对用户隐藏；这是面向小范围自用的复习工具，不是防作弊考试系统。
- 题库内容需要任课老师/你自己再核对一遍；若发现题目、答案或范围问题，直接修改 `questions.js`。
- 如果后续要增加账号、班级排名、云端同步或教师批改主观题，才需要后端服务。
