const body = document.body;
const header = document.querySelector("[data-header]");
const progressBar = document.querySelector(".scroll-progress i");
const loader = document.querySelector(".loader");
const loaderCount = document.querySelector(".loader__count");
const loaderRule = document.querySelector(".loader__rule i");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const projectModal = document.querySelector("[data-project-modal]");
const modalVideo = projectModal.querySelector("[data-modal-video]");
const modalClose = projectModal.querySelector(".project-modal__close");
const toast = document.querySelector(".toast");

modalVideo.setAttribute("controlslist", "nodownload noremoteplayback noplaybackrate");
modalVideo.disablePictureInPicture = true;
modalVideo.disableRemotePlayback = true;
modalVideo.addEventListener("contextmenu", (event) => event.preventDefault());
modalVideo.addEventListener("dragstart", (event) => event.preventDefault());

const projects = {
  zhishui: {
    video: "assets/videos/zhishui-robot.mp4",
    poster: "assets/images/projects/zhishui.jpg",
    category: "企业项目片 / 科技品牌故事",
    duration: "03:32",
    title: "《智水机器人》 / 下潜",
    description:
      "围绕水下机器人项目的真实研发过程，把技术难题、实验受挫、团队协作与阶段成果组织成完整叙事。采访、实验现场、设备细节与水下画面共同推进项目价值。",
    role: "策划 / 拍摄 / 剪辑 / 包装 / 调色",
    delivery: "公众号传播 / 企业内部宣传",
    tags: ["科技项目", "研发攻坚", "人物采访", "纪实叙事", "公众号"],
  },
  tujiaoshou: {
    video: "assets/videos/tujiaoshou.mp4",
    poster: "assets/images/projects/tujiaoshou.jpg",
    category: "企业项目片 / 产品创新故事",
    duration: "04:37",
    title: "《图角兽》 / 产品创新故事",
    description:
      "从产品设想、临时工位和基础算法研发切入，用团队访谈、工作现场、测试片段与三维场景讲清一项创新如何从概念走向应用，让技术表达拥有人物温度。",
    role: "策划 / 拍摄 / 剪辑 / 包装 / 调色",
    delivery: "公众号传播 / 企业内部宣传",
    tags: ["品牌成果", "团队故事", "三维表达", "产品创新", "公众号"],
  },
  castrol: {
    video: "assets/videos/castrol-sep.mp4",
    poster: "assets/images/projects/castrol.jpg",
    category: "商业短视频 / 抖音产品引流",
    duration: "系列共10条 · 单条 00:29",
    title: "嘉实多 / 9月产品引流系列",
    description:
      "围绕门店保养服务完成整组10条产品引流短视频。以人物冲突和服务卖点快速切入，通过发动机舱除尘、玻璃水、全车检测等实拍建立信任，再落到价格、无套路与点击引导。",
    role: "整组10条 / 独立完成全流程",
    delivery: "抖音投放 / 9月产品引流系列",
    tags: ["真人出镜", "服务实拍", "价格锚点", "字幕包装", "CTA"],
  },
  october: {
    video: "assets/videos/october-offer.mp4",
    poster: "assets/images/projects/october.jpg",
    category: "商业短视频 / 抖音常规带货",
    duration: "系列共5条 · 单条 00:23",
    title: "10月常规带货套餐 / 系列短视频",
    description:
      "整组5条常规带货套餐中的代表成片。以生活化钩子引出保养价格，对比全合成机油套餐的利益点，并加入产品特写、服务项目与退款承诺，形成完整的转化闭环。",
    role: "整组5条 / 独立完成全流程",
    delivery: "抖音投放 / 10月常规带货套餐",
    tags: ["利益点前置", "价格对比", "产品特写", "信任承诺", "抖音带货"],
  },
  faw: {
    video: "assets/videos/faw-yiyi08.mp4",
    poster: "assets/images/projects/faw.jpg",
    category: "商业短视频 / 汽车真人口播",
    duration: "00:27",
    title: "一汽悦意08 / 真人口播",
    description:
      "在固定利益点标题下，通过真人口播与车内、车身功能演示组织空间、续航、补能、置换补贴和月供信息，把产品配置转译成更容易理解的用户价值。",
    role: "剪辑 / 字幕包装 / 成片输出",
    delivery: "汽车真人口播 / 抖音投放",
    tags: ["真人口播", "产品功能", "信息提炼", "利益点", "汽车内容"],
  },
  ora: {
    video: "assets/videos/ora-5plus.mp4",
    poster: "assets/images/projects/ora.jpg",
    category: "商业短视频 / 汽车产品功能",
    duration: "00:17",
    title: "长城欧拉5PLUS / 产品功能短视频",
    description:
      "用高密度车身、后备箱、后排与座舱特写快速展示空间变化，将“后备箱780L”“纵深1.9m以上”等功能信息直接转化为画面证据，并衔接到直播与底价引导。",
    role: "剪辑 / 卖点包装 / 成片输出",
    delivery: "产品功能短视频 / 抖音引流",
    tags: ["产品卖点", "功能演示", "字幕包装", "直播引流", "汽车内容"],
  },
  forest: {
    video: "assets/videos/forest-mail-ai.mp4",
    poster: "assets/images/projects/forest.jpg",
    category: "AI创意 / 个人兴趣项目",
    duration: "01:35",
    title: "AI动画短片 /《森林邮差》",
    description:
      "个人兴趣驱动的AI动画实验。从脚本参与、即梦与可灵视觉生成，到剪辑、配音与中英双语字幕，尝试用完整角色关系和童话叙事呈现一段轻松、奇幻的森林故事。",
    role: "脚本参与 / AI生成 / 剪辑 / 配音",
    delivery: "个人AI动画实验 / 中英双语字幕",
    tags: ["即梦", "可灵", "AI生成", "AI配音", "双语字幕"],
  },
};

const photos = [
  {
    key: "warm01",
    image: "assets/images/photography/portrait-warm-01.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 暖调棚拍",
    title: "暖棕独白",
    alt: "暖棕光线下托腮注视镜头的女性棚拍人像",
    description: "以低饱和暖棕背景和侧向柔光塑造情绪，让视线、手势与暗部层次集中在人物面部。",
  },
  {
    key: "warm02",
    image: "assets/images/photography/portrait-warm-02.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 暖调棚拍",
    title: "视线之外",
    alt: "暖光下抬手整理头发、侧脸看向一边的女性人像",
    description: "捕捉整理头发时的自然侧脸，用发丝高光和留白完成一张更松弛的叙事性人像。",
  },
  {
    key: "warm03",
    image: "assets/images/photography/portrait-warm-03.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 暖调棚拍",
    title: "暖光之间",
    alt: "暖黄色背景前盘腿而坐的女性棚拍人像",
    description: "用大面积暖色背景、坐姿线条和块面阴影，呈现安静但具有张力的画面关系。",
  },
  {
    key: "warm04",
    image: "assets/images/photography/portrait-warm-04.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 暖调棚拍",
    title: "一束侧光",
    alt: "暖色侧光照亮发丝与人物的女性棚拍半身像",
    description: "侧光勾勒发丝、肩颈和手部轮廓，在暗背景前保留柔和而有方向感的光线层次。",
  },
  {
    key: "warm05",
    image: "assets/images/photography/portrait-warm-05.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 暖调棚拍",
    title: "安静注视",
    alt: "暖光中托腮直视镜头的女性棚拍人像",
    description: "用正面眼神和托腮姿态建立直接交流，暖光让画面保留柔软、亲近的情绪。",
  },
  {
    key: "warm06",
    image: "assets/images/photography/portrait-warm-06.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 暖调棚拍",
    title: "近景情绪",
    alt: "深棕色低明度光线中的女性近景人像",
    description: "收紧景别并压低环境亮度，让视线与肤色成为画面中最清晰的视觉锚点。",
  },
  {
    key: "warm07",
    image: "assets/images/photography/portrait-warm-07.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 暖调棚拍",
    title: "松弛时刻",
    alt: "浅米色背景前坐着的女性暖调棚拍人像",
    description: "通过较低的拍摄角度和舒展坐姿，呈现更轻盈自然的人物状态。",
  },
  {
    key: "business01",
    image: "assets/images/photography/portrait-business-01.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 职业形象",
    title: "蓝色职业肖像 · 全身",
    alt: "身穿浅蓝色套装的女性职业肖像全身照",
    description: "干净背景与稳定站姿强调专业、可信和清爽，适用于企业人物介绍与职业形象展示。",
  },
  {
    key: "business02",
    image: "assets/images/photography/portrait-business-02.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 职业形象",
    title: "蓝色职业肖像 · 半身",
    alt: "身穿浅蓝色西装外套的女性职业肖像半身照",
    description: "半身景别更聚焦表情与服装质感，用柔和布光保持肤色自然和职业气质。",
  },
  {
    key: "cosplay01",
    image: "assets/images/photography/portrait-cosplay-01.jpg",
    category: "portrait",
    categoryLabel: "PORTRAIT / 角色造型",
    title: "角色造型肖像",
    alt: "白底前的黑发红瞳角色造型肖像",
    description: "以纯白背景突出角色造型、眼神和动作，在简洁环境里保留二次元人物的辨识度。",
  },
  {
    key: "space01",
    image: "assets/images/photography/space-01.jpg",
    category: "space",
    categoryLabel: "SPACE / 商业空间",
    title: "工业风空间 · 入口",
    alt: "透过前景绿植拍摄的工业风室内吧台与酒架",
    description: "以虚化绿植作为前景遮挡，增强空间纵深，让吧台、灯光与酒架形成有层次的入口视角。",
  },
  {
    key: "space02",
    image: "assets/images/photography/space-02.jpg",
    category: "space",
    categoryLabel: "SPACE / 商业空间",
    title: "工业风空间 · 墙面细节",
    alt: "黑板书写的工业风空间墙面与酒架细节",
    description: "用斜向线条和局部暖光强调墙绘、酒架与材质的对比，呈现空间细节的秩序感。",
  },
  {
    key: "space03",
    image: "assets/images/photography/space-03.jpg",
    category: "space",
    categoryLabel: "SPACE / 商业空间",
    title: "工业风空间 · 主吧台",
    alt: "带暖光灯带的工业风长吧台与整排高脚椅",
    description: "横向构图完整交代吧台结构、灯带与材质关系，暖色木饰面平衡冷灰工业底色。",
  },
  {
    key: "space04",
    image: "assets/images/photography/space-04.jpg",
    category: "space",
    categoryLabel: "SPACE / 商业空间",
    title: "工业风空间 · 插画墙",
    alt: "黑底白字插画墙绘与暖光酒架",
    description: "利用前景玻璃与灯架形成局部遮挡，聚焦墙绘线条与陈列物之间的视觉节奏。",
  },
  {
    key: "space05",
    image: "assets/images/photography/space-05.jpg",
    category: "space",
    categoryLabel: "SPACE / 商业空间",
    title: "工业风空间 · 绿植",
    alt: "室内楼梯旁的大面积绿植与木质吧台",
    description: "以绿植的亮色打破灰黑工业空间，通过楼梯和虚化椅背建立前景、中景与纵深。",
  },
  {
    key: "graduation01",
    image: "assets/images/photography/graduation-01.jpg",
    category: "graduation",
    categoryLabel: "GRADUATION / 青春写真",
    title: "毕业照 · 跃起",
    alt: "穿学士服的女生在草地上跳起并抛出学士帽",
    description: "抓拍跃起与学士帽腾空的瞬间，用低角度和蓝天背景强化青春的释放感。",
  },
  {
    key: "graduation02",
    image: "assets/images/photography/graduation-02.jpg",
    category: "graduation",
    categoryLabel: "GRADUATION / 青春写真",
    title: "毕业照 · 纸飞机",
    alt: "穿校服的女生在草地上举起用书折叠的纸飞机",
    description: "利用草地、树影与逆光形成清新色调，让纸飞机成为连接人物动作与青春记忆的符号。",
  },
  {
    key: "graduation03",
    image: "assets/images/photography/graduation-03.jpg",
    category: "graduation",
    categoryLabel: "GRADUATION / 青春写真",
    title: "毕业照 · 逆光",
    alt: "夕阳逆光中穿白色长裙遮面微笑的女生",
    description: "夕阳轮廓光勾出头发与裙摆，用遮面笑容保留真实、生动的情绪瞬间。",
  },
];

function setMenu(open) {
  body.classList.toggle("is-locked", open);
  mobileMenu.classList.toggle("is-open", open);
  menuToggle.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  mobileMenu.setAttribute("aria-hidden", String(!open));
}

menuToggle.addEventListener("click", () => {
  setMenu(!mobileMenu.classList.contains("is-open"));
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
    setMenu(false);
  }
});

function handleScroll() {
  const scrollTop = window.scrollY;
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollRange > 0 ? scrollTop / scrollRange : 0;

  progressBar.style.transform = `scaleY(${progress})`;
  header.classList.toggle("is-scrolled", scrollTop > 30);
  header.classList.remove("is-hidden");
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
);

document.querySelectorAll(".reveal, .reveal-image").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
  revealObserver.observe(element);
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".work-item").forEach((project) => {
      project.classList.toggle(
        "is-filtered",
        filter !== "all" && project.dataset.category !== filter,
      );
    });
  });
});

const modalCategory = projectModal.querySelector("[data-modal-category]");
const modalDuration = projectModal.querySelector("[data-modal-duration]");
const modalTitle = projectModal.querySelector("[data-modal-title]");
const modalDescription = projectModal.querySelector("[data-modal-description]");
const modalRole = projectModal.querySelector("[data-modal-role]");
const modalDelivery = projectModal.querySelector("[data-modal-delivery]");
const modalTags = projectModal.querySelector("[data-modal-tags]");

function openProject(key) {
  const project = projects[key];
  if (!project) return;

  modalCategory.textContent = project.category;
  modalDuration.textContent = project.duration;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalRole.textContent = project.role;
  modalDelivery.textContent = project.delivery;
  modalTags.innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join("");
  modalVideo.poster = project.poster;
  modalVideo.src = project.video;
  modalVideo.load();

  if (!projectModal.open) projectModal.showModal();
  body.classList.add("is-locked");
  window.setTimeout(() => modalVideo.play().catch(() => {}), 120);
}

function closeProject() {
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  if (projectModal.open) projectModal.close();
  body.classList.remove("is-locked");
}

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});

modalClose.addEventListener("click", closeProject);
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) closeProject();
});
projectModal.addEventListener("close", () => {
  modalVideo.pause();
  body.classList.remove("is-locked");
});
projectModal.querySelector("[data-modal-contact]").addEventListener("click", closeProject);

const photoLightbox = document.querySelector("[data-photo-lightbox]");
const photoFull = photoLightbox.querySelector("[data-photo-full]");
const photoCategoryLabel = photoLightbox.querySelector("[data-photo-category-label]");
const photoTitle = photoLightbox.querySelector("[data-photo-title]");
const photoDescription = photoLightbox.querySelector("[data-photo-description]");
const photoCounter = photoLightbox.querySelector("[data-photo-counter]");
const photoRail = document.querySelector("[data-photo-grid]");
const photoRailCurrent = document.querySelector("[data-photo-rail-current]");
const photoRailTotal = document.querySelector("[data-photo-rail-total]");
const photoRailPrev = document.querySelector("[data-photo-rail-prev]");
const photoRailNext = document.querySelector("[data-photo-rail-next]");
let currentPhotoIndex = 0;
let currentPhotoTrigger = null;
let photoRailFrame = 0;

function visiblePhotoItems() {
  return [...photoRail.querySelectorAll(".photo-item")].filter(
    (item) => !item.classList.contains("is-filtered"),
  );
}

function nearestPhotoRailIndex(items) {
  return items.reduce((nearest, item, index) => {
    const currentDistance = Math.abs(item.offsetLeft - photoRail.scrollLeft);
    const nearestDistance = Math.abs(items[nearest].offsetLeft - photoRail.scrollLeft);
    return currentDistance < nearestDistance ? index : nearest;
  }, 0);
}

function updatePhotoRail() {
  const items = visiblePhotoItems();
  const index = nearestPhotoRailIndex(items);
  photoRailCurrent.textContent = String(index + 1).padStart(2, "0");
  photoRailTotal.textContent = String(items.length).padStart(2, "0");
  photoRailPrev.disabled = index === 0;
  photoRailNext.disabled = index === items.length - 1;
}

function stepPhotoRail(direction) {
  const items = visiblePhotoItems();
  const current = nearestPhotoRailIndex(items);
  const targetIndex = Math.max(0, Math.min(items.length - 1, current + direction));
  const target = items[targetIndex];
  photoRail.scrollTo({
    left: target.offsetLeft - items[0].offsetLeft,
    behavior: "smooth",
  });
}

photoRailPrev.addEventListener("click", () => stepPhotoRail(-1));
photoRailNext.addEventListener("click", () => stepPhotoRail(1));
photoRail.addEventListener("scroll", () => {
  window.cancelAnimationFrame(photoRailFrame);
  photoRailFrame = window.requestAnimationFrame(updatePhotoRail);
});

function renderPhoto(index) {
  currentPhotoIndex = (index + photos.length) % photos.length;
  const photo = photos[currentPhotoIndex];
  photoFull.src = photo.image;
  photoFull.alt = photo.alt;
  photoFull.style.objectFit = "contain";
  photoFull.style.maxWidth = "none";
  photoFull.style.maxHeight = "none";
  photoFull.style.width = "100%";
  photoFull.style.height = "100%";
  photoCategoryLabel.textContent = photo.categoryLabel;
  photoTitle.textContent = photo.title;
  photoDescription.textContent = photo.description;
  photoCounter.textContent = `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${photos.length}`;
}

function openPhoto(key, trigger) {
  const index = photos.findIndex((photo) => photo.key === key);
  if (index < 0) return;
  currentPhotoTrigger = trigger;
  renderPhoto(index);
  if (!photoLightbox.open) photoLightbox.showModal();
  body.classList.add("is-locked");
}

function closePhotoLightbox() {
  if (photoLightbox.open) photoLightbox.close();
  body.classList.remove("is-locked");
  currentPhotoTrigger?.focus();
}

document.querySelectorAll("[data-photo]").forEach((button) => {
  button.addEventListener("click", () => openPhoto(button.dataset.photo, button));
});

photoLightbox.querySelector(".photo-lightbox__close").addEventListener("click", closePhotoLightbox);
photoLightbox.querySelector("[data-photo-prev]").addEventListener("click", () => {
  renderPhoto(currentPhotoIndex - 1);
});
photoLightbox.querySelector("[data-photo-next]").addEventListener("click", () => {
  renderPhoto(currentPhotoIndex + 1);
});
photoLightbox.addEventListener("click", (event) => {
  if (event.target === photoLightbox) closePhotoLightbox();
});
photoLightbox.addEventListener("close", () => {
  body.classList.remove("is-locked");
});
document.addEventListener("keydown", (event) => {
  if (!photoLightbox.open) return;
  if (event.key === "ArrowLeft") renderPhoto(currentPhotoIndex - 1);
  if (event.key === "ArrowRight") renderPhoto(currentPhotoIndex + 1);
});

document.querySelectorAll("[data-photo-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.photoFilter;
    document.querySelectorAll("[data-photo-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".photo-item").forEach((item) => {
      item.classList.toggle(
        "is-filtered",
        filter !== "all" && item.dataset.photoCategory !== filter,
      );
    });
    photoRail.scrollTo({ left: 0, behavior: "auto" });
    window.requestAnimationFrame(updatePhotoRail);
  });
});

updatePhotoRail();

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async (event) => {
    event.preventDefault();
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      toast.textContent = value === "lyl071622" ? "微信号已复制" : "邮箱已复制";
    } catch {
      toast.textContent = value;
    }
    toast.classList.add("is-visible");
    window.clearTimeout(window.toastTimer);
    window.toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll("[data-nav]")];
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" },
);
sections.forEach((section) => navObserver.observe(section));

window.addEventListener("load", () => {
  let count = 0;
  loaderRule.style.transition = "transform 1s cubic-bezier(.22,1,.36,1)";
  loaderRule.style.transform = "scaleX(1)";
  const counter = window.setInterval(() => {
    count += Math.floor(Math.random() * 9) + 6;
    if (count >= 100) {
      count = 100;
      window.clearInterval(counter);
      loaderCount.textContent = "100";
      window.setTimeout(() => {
        loader.classList.add("is-done");
        document.querySelector(".hero .reveal")?.classList.add("is-visible");
      }, 220);
    } else {
      loaderCount.textContent = String(count).padStart(2, "0");
    }
  }, 48);
});
