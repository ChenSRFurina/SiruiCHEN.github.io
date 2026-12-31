const theme = document.querySelector("#theme");
function setTheme(value) {
  const dark = value === "dark";
  document.documentElement.dataset.theme = value;
  theme.setAttribute("aria-pressed", dark);
  theme.querySelector("use").setAttribute("href", dark ? "#sun" : "#moon");
}
setTheme(document.documentElement.dataset.theme || "light");
theme.dataset.ready = "";
theme.addEventListener("click", () => {
  const next = theme.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("sc-theme", next); } catch {}
});

const navigation = Array.from(document.querySelectorAll("nav a"));
const sections = navigation.map(link => document.querySelector(link.hash));
let current;
function syncNav() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= 142) index = i;
  });
  if (atEnd) index = location.hash === "#experience" &&
      sections[2].getBoundingClientRect().top <= 160 ? 2 : sections.length - 1;
  if (current === index) return;
  current = index;
  navigation.forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
for (const event of ["load", "scroll", "resize", "hashchange"]) {
  window.addEventListener(event, syncNav, { passive: true });
}
syncNav();

const citations = {
  robo: `@misc{chen2026roboevolve,
  title = {{RoboEvolve}: Co-Evolving Planner-Simulator for Robotic Manipulation with Limited Data},
  author = {Chen, Harold Haodong and Chen, Sirui and Xu, Yingjie and Ge, Wenhang and Chen, Ying-Cong},
  year = {2026},
  archivePrefix = {arXiv},
  eprint = {2605.13775},
  url = {https://arxiv.org/abs/2605.13775}
}`,
  tivi: `@inproceedings{chen2026tivibench,
  title = {{TiViBench}: Benchmarking Think-in-Video Reasoning for Video Generative Models},
  author = {Chen, Harold Haodong and Lan, Disen and Shu, Wen-Jie and Liu, Qingyang and Wang, Zihan and Chen, Sirui and Cheng, Wenkai and Chen, Kanghao and Zhang, Hongfei and Zhang, Zixin and Guo, Rongjin and Cheng, Yu and Chen, Ying-Cong},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year = {2026},
  url = {https://arxiv.org/abs/2511.13704}
}`,
  pre: `@inproceedings{xu-etal-2025-pregenie,
  title = {{PreGenie}: An Agentic Framework for High-quality Visual Presentation Generation},
  author = {Xu, Xiaojie and Xu, Xinli and Chen, Sirui and Chen, Haoyu and Zhang, Fan and Chen, Ying-Cong},
  booktitle = {Findings of the Association for Computational Linguistics: EMNLP 2025},
  year = {2025},
  pages = {3045--3063},
  doi = {10.18653/v1/2025.findings-emnlp.165},
  url = {https://aclanthology.org/2025.findings-emnlp.165/}
}`
};

const dialog = document.getElementById("citation");
const content = dialog.querySelector("pre");
const copy = document.getElementById("copy");
if (dialog.showModal) {
  document.querySelectorAll("[data-cite]").forEach(button => {
    button.dataset.ready = "";
    button.addEventListener("click", () => {
      copy.textContent = "Copy citation";
      content.textContent = citations[button.dataset.cite];
      dialog.showModal();
    });
  });
}
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right ||
      event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(content.textContent);
    copy.textContent = "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(content);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = "Selected — use Copy";
  }
});
