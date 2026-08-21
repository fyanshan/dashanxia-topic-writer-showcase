const demoSteps = [
  {
    stage: 1,
    user: "开始撰稿。\n选题：普通人如何用 AI 做出第一套可复用的工作流？\n参考素材：一篇工作流文章、一份案例资料和一张流程截图。\n请先提炼素材并生成大纲。",
    agent: "已收到选题和参考素材。\n\n我会先判断选题是否适合目标读者，再提炼核心观点、分级素材并生成大纲。",
    button: "查看素材提炼"
  },
  {
    stage: 2,
    user: null,
    agent: "【选题判断】\n适合“AI设计师的自留地”，具备实用性和可操作性。\n\n【核心观点】\nAI 的价值不只是生成内容，而是帮助用户沉淀可复用的工作流程。",
    card: "outline",
    button: "确认大纲，继续写初稿"
  },
  {
    stage: 3,
    user: "OK，按照这个大纲继续写初稿，并创建为飞书文档。",
    agent: "初稿已完成。\n\n文章围绕“为什么—是什么—怎么做”展开，已完成自查。",
    card: "draft",
    button: "查看模拟飞书初稿"
  },
  {
    stage: 4,
    user: "我已经审核完成，定稿，请将最终版本保存到 Obsidian 草稿文件夹。",
    agent: "已收到“定稿”指令。\n\n最终版本已完成模拟归档。真实运行时，此处会将 Markdown 文件写入 Obsidian 草稿库。",
    card: "archive",
    button: "重新体验"
  }
];

let currentStep = -1;
const chatBody = document.querySelector("#chatBody");
const startButton = document.querySelector("#startDemo");
const nextButton = document.querySelector("#nextDemo");
const stageList = document.querySelectorAll("#stageList li");
const toast = document.querySelector("#toast");

function addMessage(kind, text) {
  const message = document.createElement("div");
  message.className = `message ${kind}`;
  message.innerHTML = `<div class="message-label">${kind === "user" ? "你" : "选题撰稿员"}</div><div class="message-bubble"></div>`;
  message.querySelector(".message-bubble").textContent = text;
  chatBody.appendChild(message);
}

function addAgentCard(type) {
  const wrapper = document.createElement("div");
  wrapper.className = "message";
  const card = document.createElement("div");
  card.className = "demo-card";
  if (type === "outline") {
    card.innerHTML = `<div class="card-label">OUTLINE / 大纲预览</div><h4>普通人如何用 AI 做出第一套可复用的工作流？</h4><ul><li>为什么用了 AI，效率仍然没有提升</li><li>什么是可复用的 AI 工作流</li><li>如何从一个具体任务开始搭建</li><li>三个可以立即尝试的场景</li></ul><div class="demo-notice">真实流程：此处等待用户回复“OK”。</div>`;
  } else if (type === "draft") {
    card.innerHTML = `<div class="card-label">DRAFT / 飞书初稿预览</div><h4>普通人如何用 AI 做出第一套可复用的工作流？</h4><p style="margin:0;color:#607068;font-size:11px;line-height:1.8">很多人第一次使用 AI 时，都会期待它直接替自己完成工作。但真正能够持续提高效率的，并不是某一次生成结果，而是一套可以重复使用的流程……</p><span class="fake-link">模拟飞书文档 · 不连接真实飞书</span>`;
  } else {
    card.innerHTML = `<div class="card-label">ARCHIVE / Obsidian 归档预览</div><h4>普通人如何用AI做出第一套可复用的工作流-2026-08-21.md</h4><p style="margin:0;color:#607068;font-size:11px;line-height:1.8">状态：模拟归档完成。页面不会访问或写入你的 Obsidian。</p>`;
  }
  wrapper.appendChild(card);
  chatBody.appendChild(wrapper);
}

function updateStages(stage) {
  stageList.forEach((item, index) => {
    item.classList.toggle("current", index === stage - 1);
    item.classList.toggle("done", index < stage - 1);
  });
}

function renderStep() {
  const step = demoSteps[currentStep];
  updateStages(step.stage);
  if (step.user) addMessage("user", step.user);
  addMessage("agent", step.agent);
  if (step.card) addAgentCard(step.card);
  nextButton.disabled = false;
  nextButton.textContent = step.button;
  if (currentStep === demoSteps.length - 1) nextButton.textContent = "重新体验 ↻";
  chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
}

function startDemo() {
  currentStep = 0;
  document.querySelector("#welcomeState")?.remove();
  startButton?.remove();
  renderStep();
}

function nextDemo() {
  if (currentStep === demoSteps.length - 1) {
    currentStep = -1;
    chatBody.innerHTML = `<div class="welcome-state" id="welcomeState"><div class="welcome-icon">✦</div><h3>准备好把选题交给我了吗？</h3><p>点击下方按钮，查看一次从“选题和素材”到“定稿归档”的完整模拟流程。</p><button class="button button-primary" id="startDemo" type="button">开始体验 <span>→</span></button></div>`;
    document.querySelector("#startDemo").addEventListener("click", startDemo);
    nextButton.disabled = true;
    nextButton.textContent = "继续 →";
    updateStages(1);
    return;
  }
  currentStep += 1;
  renderStep();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

startButton?.addEventListener("click", startDemo);
nextButton?.addEventListener("click", nextDemo);
document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      showToast("指令已复制");
      button.textContent = "已复制";
      window.setTimeout(() => { button.textContent = "复制"; }, 1500);
    } catch {
      showToast("请手动选择并复制指令");
    }
  });
});
