# Medical Safety Atlas · 医疗安规实验室 0.3

> [!IMPORTANT]
> **[MIT + Commons Clause 1.0](LICENSE)**
>
> 个人和企业均可免费使用、修改和分享。**禁止直接转售或换名出售**，也不得对价值全部或主要来自本软件功能的产品或服务收费。可以集成到有独立价值的商业产品中，前提是其价值并非全部或主要来自本软件。分发副本或实质性部分时，请保留版权声明和完整许可（含 Commons Clause）。
>
> Free to use, modify and share, including for internal business use. **No direct resale or rebranding for sale.** You may integrate this software into commercial products, but you may not charge for products or services whose value derives entirely or substantially from its functionality. Include the copyright and full license notices, including the Commons Clause, in copies or substantial portions.

**[在线打开安规实验室](https://eliolai.github.io/medical-safety-atlas/)**

[下载 ZIP](https://github.com/ElioLai/medical-safety-atlas/archive/refs/heads/main.zip) · [MIT + Commons Clause 1.0](LICENSE) · [安规预览](checks/current/1366-zh-webgl-labs-stability-why.png)

**双击 [审阅/index.html](审阅/index.html) 即可离线试学。** 只需这一个文件，无需安装、服务器或账号。默认进入推车稳定性。右上角可以切换中英文。所有模拟量均为教学假设，仅在主动点击标准链接时才会跳到外部网站。网页不访问设备接口。

以 IEC 60601-1 第 3.2 版为查阅主线，7 类共 25 个交互界面，包括 1 个固定几何剖面、20 个可旋转的三维实验和 4 个三维资料核对场景。条款地图覆盖第 1–17 章的选题。它没有收录标准全文，也没有把每一款都做成仿真。章节、适用范围、数据来源和实测见 [核验记录](checks/核验.md)。

## 第一次试学

1. 在首页点「演示倾斜」。看重力线接近并越过外侧轮。点「还原」后改重心高度或偏载。余量为负只说明这个静态截面的投影越界。
2. 选「温升与环境」→「温升」。先点「记下对照」，再选散热「较弱」。对照蓝、灰两条曲线。改回基准散热，只将环境温度改为 30 °C。曲线重合时再看两次表面温度。
3. 选「电气防护」→「绝缘剖面」。同一槽深下切换「计入槽壁」和「跨槽计量」。两种假设下空气路径均为 6 mm，计量沿面分别为 8.8 mm 和 6 mm。槽宽是否满足计量条件须另查。
4. 打开「实验目录」中的「整机案例」，选择「外壳改版后温度升高」。依次排查温升、液体路径、防火外壳和材料处理，最后查看四项观察并选择综合判断。

### 操作

- 拖动模型旋转，点三维部件或引线标注改变量。按键操作时先让画面获得焦点，用方向键旋转、Home 复位，三维页还支持 + 和 − 缩放。PCB 页以受限视角观察固定截面。
- 「播放标线」只控制路径上的流动提示。12 个场景另有一次性参数演示，温升的播放键在曲线旁。点「停在此刻」保留当前值，点「继续演示」接着看。演示会压缩时间。训练任务优先让学员自己改变参数。
- 「复位」重置视角。「还原」重置当前实验参数。「记下对照」保存本课参考状态，变更后可用「交换」来回比较。「清除」移除该课对照。
- 「条款地图」按章浏览，也可搜索编号、中文或英文关键词。输入 8.7.3 时可找到选题 8.7。每项显示实际对应的章条，不代表已核实更细的款项。108 个问题中，69 项指向相关实验或资料示例，39 项提供展开式核对要点。
- 页面末尾「组件解说」按需展开。各课的参数、对照和完成标记仅保存在当前页面内存中。刷新回到同一主题的初始值并清空学习进度。

### 四层学习

|层次|要做什么|
|---|---|
|L1 入门|认部件、变量和简化条件。|
|L2 预测|先选答案，再载入实验。按任务改动后返回看解释。每课一次预测。|
|L3 原理|从通俗理解、物理或逻辑机制、标准查阅线索切入。载入情景后可以看实时读数，共 60 个情景。|
|L4 排查|先定位，再载入并控制变量，最后复核证据。无关参数偏离时，复核会重新锁定。诊断和复核均正确才记为完成，共 60 个案例。|

7 个整机案例从现有 L4 中选取 27 站，每案另设一个综合判断。每站是独立的教学假设，读数不在各站间传递。目录可继续未完成的路线，也能在汇总中回看单站。

## 按主题试学

下列链接可直达在线实验。离线版可在实验目录里按名称选择。

|类别|可打开的页面|建议对照|
|---|---|---|
|电气防护|[PCB](https://eliolai.github.io/medical-safety-atlas/#pcb) · [保护接地](https://eliolai.github.io/medical-safety-atlas/#pe) · [漏电流](https://eliolai.github.io/medical-safety-atlas/#leakage) · [MOOP 与 MOPP](https://eliolai.github.io/medical-safety-atlas/#mop) · [内部布线](https://eliolai.github.io/medical-safety-atlas/#wiring)|在哪个边界计量，哪一段发生变化，哪些对象缺资料。|
|机械与结构|[推车](https://eliolai.github.io/medical-safety-atlas/#stability) · [夹挤](https://eliolai.github.io/medical-safety-atlas/#pinch) · [支撑](https://eliolai.github.io/medical-safety-atlas/#support) · [承压](https://eliolai.github.io/medical-safety-atlas/#pressure) · [声能](https://eliolai.github.io/medical-safety-atlas/#sound) · [机械冲击](https://eliolai.github.io/medical-safety-atlas/#impact)|区分支承与偏载、限位与护罩、弯矩与挠度、合力与强度、直达声与总声场、能量与损伤。|
|温升与环境|[温升](https://eliolai.github.io/medical-safety-atlas/#heat) · [液体进入](https://eliolai.github.io/medical-safety-atlas/#ingress) · [防火外壳](https://eliolai.github.io/medical-safety-atlas/#enclosure) · [材料与清洁](https://eliolai.github.io/medical-safety-atlas/#materials)|数值和路径变化能说明什么，哪些仍需实物或资料评价。|
|辐射与输出|[光辐射](https://eliolai.github.io/medical-safety-atlas/#light) · [输出控制](https://eliolai.github.io/medical-safety-atlas/#output) · [报警](https://eliolai.github.io/medical-safety-atlas/#alarm)|检查光路、显示来源和提示到达位置。|
|故障与软件|[单一故障](https://eliolai.github.io/medical-safety-atlas/#sfc) · [过期数据](https://eliolai.github.io/medical-safety-atlas/#pems)|一个共同起因影响几处，显示值与最后有效样本相隔多久。|
|系统与 EMC|[系统联动](https://eliolai.github.io/medical-safety-atlas/#system) · [磁场耦合](https://eliolai.github.io/medical-safety-atlas/#emc)|比较端点与组合可用性，查看姿态、面积和磁场变化率的影响。|
|通用与标识|[标准范围](https://eliolai.github.io/medical-safety-atlas/#scope) · [试验策划](https://eliolai.github.io/medical-safety-atlas/#plan) · [分类标识](https://eliolai.github.io/medical-safety-atlas/#label)|版本、功能、样品及随附资料是否一致。|

### 安全边界

模型不提供实际接线、断开保护、带电或耐压操作。每项尺寸、倍率、观察时刻与状态都是教学用设定。不得据图操作设备或宣称符合标准。路径便于阅读，可能透过外壳显示。颜色用于区分状态，没有安全等级或报警优先级含义。实际项目需核查适用版本、并列与专用标准、真实结构、风险管理文件和完整评价依据。

IEC 60601-1 Ed. 3.2 是本页的章条索引。GB 9706.1—2020 修改采用 IEC 60601-1:2012，需另查国内差异。IEC 62353:2014 涉及在役、周期性与维修后等安全评价，不能直接替代设计符合性评价。官方来源和各场景的限制见 [核验记录](checks/核验.md)。

## 源码与复现

- [build.py](build.py) 串联本地 HTML、样式、双语课程和渲染库，只需 Python 3.10+ 标准库。主产物位于 [审阅/index.html](审阅/index.html)。
- [studio.js](src/studio.js)、[parts.js](src/parts.js) 提供相机、点选、三维部件和路径。WebGL2 不可用时，SVG 降级绘制省略阴影与纹理文字，控件和读数保留。
- [pcb.js](src/pcb.js)、[models.js](src/models.js) 保留初始五课。[workshop.js](src/workshop.js) 注册新课和受控比较。[mechanical.js](src/mechanical.js)、[temperature.js](src/temperature.js)、[emission.js](src/emission.js)、[systems.js](src/systems.js)、[general.js](src/general.js) 定义新增模型和参数。
- [atlas.js](src/atlas.js)、[reading.js](src/reading.js) 提供条款地图和核对要点。[study.js](src/study.js)、[learningA.js](src/learningA.js)、[learningB.js](src/learningB.js)、[trails.js](src/trails.js) 提供分层学习与整机复核。
- [build_pwa.py](build_pwa.py) 生成 [构建/PWA](构建/PWA/index.html) 静态文件。它的清单和缓存与单文件版分开。只在支持 Service Worker 的静态站点语境使用缓存，首次载入完成后再离线。
- 浏览器测试另需 Python Playwright、Pillow、Chrome、Edge 与 Node.js。所有测试使用临时配置。运行以下命令时从项目目录进入 PowerShell 7，无需更改系统联网方式。

```pwsh
$env:TEMP = $env:TMP = $PWD.Path
python -B build.py
python -B build_pwa.py
node checks/algebra.mjs
node checks/models.mjs
python -X utf8 -B checks/test.py
python -X utf8 -B checks/workshop.py
python -X utf8 -B checks/pick.py
python -X utf8 -B checks/anchors.py
python -X utf8 -B checks/guide.py
python -X utf8 -B checks/trails.py
python -X utf8 -B checks/layout.py
python -X utf8 -B checks/playback.py
python -X utf8 -B checks/edge.py chrome
python -X utf8 -B checks/edge.py
python -X utf8 -B checks/cross.py
python -X utf8 -B checks/cross.py edge
python -X utf8 -B checks/pwa.py
```

测试写入 checks/current。对应的发布检查脚本为 [package.py](checks/package.py)，它只接受与核验记录指纹一致的构建，并从压缩包重新构建比对。先运行 models.mjs 生成与当前构建对应的操作计划。PWA 缓存测试使用临时本机回环服务，测试离线重开前已关闭服务。需要复建图标时可选运行 [icons.py](checks/icons.py)，由浏览器渲染项目自绘的 [SVG](src/pwa/mark.svg)。开发时可用 `python -B build.py --preview` 构建 checks/preview 下的预览，避免覆盖审阅版。

## 来源与限制

[Three.js r188](https://github.com/mrdoob/three.js/tree/r188) 提供三维几何、材质、WebGLRenderer、RoundedBoxGeometry 及 SVGRenderer。MIT 许可见 [THREE-LICENSE.txt](vendor/THREE-LICENSE.txt) 和单文件 HTML 内的许可注释。已随附打包后的运行库，常规构建无需重装依赖。可选用 `node src/bundle.mjs <node_modules目录>` 再生成，使用 three 0.188.0 和 [Rolldown](https://github.com/rolldown/rolldown) 1.6.0。

按需展开、分层学习和轻量风格参考 Medical EMC Atlas v1.9.0。场景、程序化贴图、图标、问题和示例由本项目绘制与编写。没有复制其他项目的图像、界面代码、标准数据或客户资料。标准原件与仪器手册未随项目分发。

## 在线使用与发布

首次打开后等待离线缓存完成。更新时请关闭已打开的旧页面，再联网打开。

更新课程后，请按上面的构建步骤重新生成 `构建/PWA` 目录。将更新后的网页文件提交到 `main` 后，[GitHub Pages 部署流程](https://github.com/ElioLai/medical-safety-atlas/actions/workflows/pages.yml) 会发布本站。

## 免费使用与二次开发

本版本的原创代码、教学图示和配套文档适用[MIT + Commons Clause 1.0](LICENSE)。第三方组件沿用各自许可证。引用的标准、手册、商标及外部资料归各自权利人所有。

## Quick start

[Open the interactive lab](https://eliolai.github.io/medical-safety-atlas/). Explore 25 interactive safety scenes for medical electrical equipment. The models are for training only. [Download the ZIP](https://github.com/ElioLai/medical-safety-atlas/archive/refs/heads/main.zip), extract it and open `审阅/index.html` in a modern browser. No server or account is required. See the [MIT + Commons Clause 1.0 terms](LICENSE). Third-party materials retain their own terms.
