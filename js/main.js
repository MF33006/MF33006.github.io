// 项目数据（JSON格式）
const projects = [
    {
    id: 1,
    name: "race",
    subtitle: "传统外卖平台",
    overview: "效仿传统外卖，完成包括订单，用户，管理，支付，配送，数据分析等模块",
    technologies: ["springboot,MySQL,redis"],
    members: ["张鸿昊"],
    github: "https://gitee.com/nine-twenty-eight-nineteen/race",
    demo: "#"
  },
 {
    id: 2,
    name: "RPC",
    subtitle: "基于netty实现的聊天室和RPC框架",
    overview: "打破传统BIO通信，使用以NIO为地基的netty框架实现高效稳定的网络通信和远程操控功能",
    technologies: ["netty"],
    members: ["张鸿昊"],
    github: "https://github.com/zhh293/-RPC-",
    demo: "#"
  },
  {
    id: 3,
    name: "jobsensebackpart",
    subtitle: "面试智能体",
    overview: "一个面试智能体的后端部分，支持语音、视频、文本多模态分析的AI面试评测工具",
    technologies: ["springboot,springai,poatgresql,redis,websocket"],
    members: ["张鸿昊"],
    github: "https://github.com/Arisgod1/jobsensebackpart",
    demo: "#"
  },
  {
    id: 4,
    name: "tech-recomendation",
    subtitle: "AI电子设备分析/推荐平台",
    overview: "利用AI 进行设备分析，为用户推荐最合适的设备。",
    technologies: ["HTML", "CSS", "JavaScript", "Python","Flask"],
    members: ["赵舒阳", "王明富"],
    github: "https://github.com/qin-net/tech-recomendation",
    demo: "#"
  },

  {
    id: 5,
    name: "MusicShowCenter",
    subtitle: "音艺智创 - 元宇宙音乐教育平台",
    overview: "一个基于Web的元宇宙音乐教育平台，旨在提供创新的音乐学习体验。",
    technologies: ["HTML", "CSS", "JavaScript","Bootstrap 5","Flask","MySQL"],
    members: ["任诚达"],
    github: "https://github.com/enderrcd/MusicShowCenter",
    demo: "#"
  },
  {
    id: 6,
    name: "race",
    subtitle: "今日计划",
    overview: "利用ai帮您规划您的生活，支持文字、语音、图片各种格式",
    technologies: ["Vue3","Element-Plus"],
    members: ["马鑫蕊"],
    github: "https://github.com/IHIRINA/race/tree/my-vue",
    demo: "#"
  },
    {
    id: 7,
    name: "Stick On",
    subtitle: "生活磁贴",
    overview: "用磁贴写日记、用 AI 回忆人，一款帮你“把琐碎生活整理成故事”的轻量级记录工具",
    technologies: ["vue3","vite","pinia","element-plus","TypeScript","Capacitor"],
    members: ["马鑫蕊"],
    github: "https://github.com/IHIRINA/vibe",
    demo: "#"
  },
    {
    id: 8,
    name: "antiFraud",
    subtitle: "训练ai成为反诈小助手，一款实时帮您识别反诈信息的app",
    overview: "自建数据集进行训练",
    technologies: ["Vue3","Go","Pytorch"],
    members: ["马鑫蕊"],
    github: "https://github.com/IHIRINA/antiFraud",
    demo: "#"
  },


];

// 渲染项目卡片
function renderProjects() {
  const container = document.getElementById('projectsContainer');
  
  if (!container) {
    console.error('找不到项目容器元素');
    return;
  }
  
  // 使用DocumentFragment提高性能
  const fragment = document.createDocumentFragment();
  
  projects.forEach(project => {
    const projectCard = createProjectCard(project);
    fragment.appendChild(projectCard);
  });
  
  container.appendChild(fragment);
}

// 创建单个项目卡片
function createProjectCard(project) {
  // 创建卡片容器
  const card = document.createElement('div');
  card.className = 'project-card';
  
  // 添加装饰角
  card.innerHTML = `
    <div class="corner-decor top-left"></div>
    <div class="corner-decor top-right"></div>
    <div class="corner-decor bottom-left"></div>
    <div class="corner-decor bottom-right"></div>
  `;
  
  // 创建卡片头部
  const cardHeader = document.createElement('div');
  cardHeader.className = 'card-header';
  
  const projectName = document.createElement('h2');
  projectName.className = 'project-name';
  projectName.textContent = project.name;
  
  cardHeader.appendChild(projectName);
  card.appendChild(cardHeader);
  
  // 创建副标题
  const subtitle = document.createElement('h3');
  subtitle.className = 'project-subtitle';
  subtitle.textContent = project.subtitle;
  card.appendChild(subtitle);
  
  // 创建项目详情
  const details = document.createElement('div');
  details.className = 'project-details';
  
  // 添加项目概要
  const overviewItem = document.createElement('div');
  overviewItem.className = 'detail-item';
  
  const overviewTitle = document.createElement('span');
  overviewTitle.className = 'detail-title';
  overviewTitle.textContent = '概　　要';
  
  const overviewContent = document.createElement('span');
  overviewContent.className = 'detail-content';
  overviewContent.textContent = project.overview;
  
  overviewItem.appendChild(overviewTitle);
  overviewItem.appendChild(overviewContent);
  details.appendChild(overviewItem);
  
  // 添加技术栈
  const techItem = document.createElement('div');
  techItem.className = 'detail-item';
  
  const techTitle = document.createElement('span');
  techTitle.className = 'detail-title';
  techTitle.textContent = '技术栈';
  
  const techContent = document.createElement('div');
  techContent.className = 'detail-content';
  
  const techStack = document.createElement('div');
  techStack.className = 'tech-stack';
  
  project.technologies.forEach(tech => {
    const techTag = document.createElement('span');
    techTag.className = 'tech-tag';
    techTag.textContent = tech;
    techStack.appendChild(techTag);
  });
  
  techContent.appendChild(techStack);
  techItem.appendChild(techTitle);
  techItem.appendChild(techContent);
  details.appendChild(techItem);
  
  // 添加参与成员
  const membersItem = document.createElement('div');
  membersItem.className = 'detail-item';
  
  const membersTitle = document.createElement('span');
  membersTitle.className = 'detail-title';
  membersTitle.textContent = '参与成员';
  
  const membersContent = document.createElement('span');
  membersContent.className = 'detail-content';
  
  const membersList = document.createElement('div');
  membersList.className = 'members-list';
  
  project.members.forEach(member => {
    const memberTag = document.createElement('span');
    memberTag.className = 'member-tag';
    memberTag.textContent = member;
    membersList.appendChild(memberTag);
  });
  
  membersContent.appendChild(membersList);
  membersItem.appendChild(membersTitle);
  membersItem.appendChild(membersContent);
  details.appendChild(membersItem);
  
  card.appendChild(details);
  
  // 添加项目链接
  const linksContainer = document.createElement('div');
  linksContainer.className = 'links-container';
  
  const githubLink = document.createElement('a');
  githubLink.className = 'project-link';
  githubLink.href = project.github;
  githubLink.textContent = 'GitHub Repository';
  
  const demoLink = document.createElement('a');
  demoLink.className = 'project-link';
  demoLink.href = project.demo;
  demoLink.textContent = 'Demo Link';
  
  linksContainer.appendChild(githubLink);
  linksContainer.appendChild(demoLink);
  card.appendChild(linksContainer);
  
  return card;
}

// 页面加载完成后渲染项目
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
});