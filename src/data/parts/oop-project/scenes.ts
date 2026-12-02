import type { DraftScene } from '../../../types/scene';

export const scenes: DraftScene[] = [
  {
    id: 'oop-project',
    title: '综合项目作业',
    type: 'explain',
    layout: 'fullscreen',
    content: {
      body: '基于 Python 设计并实现一个系统。形式不限（命令行、GUI或Web都可以）。选题自拟。鼓励借助大语言模型，但必须在本地环境里运行通过。',
      bulletPoints: [
        '项目报告按模板撰写，报告中附运行界面截图。模板文件名即报告命名方式：学号姓名系统名称。',
        '源代码打成压缩包，与报告分开提交。',
      ],
      infoCards: [
        {
          title: '报告模板下载链接如下',
          href: '/学号姓名系统名称-Python综合实验报告.docx',
          items: ['下载后按模板填写'],
        },
        {
          title: 'Python综合项目报告提交',
          href: 'https://yunbiz.wps.cn/c/collect/cYlL4V1YrR8',
          items: ['提交项目报告'],
        },
        {
          title: 'Python综合项目-源代码',
          href: 'https://yunbiz.wps.cn/c/collect/cuE4aOEj9VE',
          items: ['提交源代码压缩包'],
        },
      ],
    },
  },
];
