const BUILTIN_ENGINES = [
  { id: "google", name: "Google", short: "G", color: "#4285f4" },
  { id: "bing", name: "Bing", short: "b", color: "#0c9a8d" },
  { id: "baidu", name: "百度", short: "百", color: "#315efb" },
  { id: "duckduckgo", name: "DuckDuckGo", short: "D", color: "#de5833" },
  { id: "github", name: "GitHub", short: "⌘", color: "#24292f" },
  { id: "bilibili", name: "哔哩哔哩", short: "B", color: "#00a1d6" },
];

const I18N = {
  "zh-CN": {
    appName: "寻迹", brandSubtitle: "快捷搜索", eyebrow: "SEARCH ANYWHERE", headline: "此刻，想找什么？", tagline: "选择一个入口，然后出发。",
    searchKeyword: "搜索关键词", search: "搜索", switchEngine: "切换引擎", searchAndHide: "搜索并隐藏", hideWindow: "隐藏窗口", settings: "偏好设置",
    language: "界面语言", languageDesc: "选择应用显示语言。", globalHotkey: "全局唤起快捷键", globalHotkeyDesc: "无论正在使用哪个软件，都能立即呼出。",
    clickToChange: "点击修改", launchAtLogin: "开机自动启动", launchAtLoginDesc: "登录 Windows 后在后台等待呼出。", customEngines: "自定义搜索引擎",
    customEnginesDesc: "添加任何支持 URL 查询的网站。", addEngine: "添加引擎", trayNote: "关闭窗口不会退出应用，可通过系统托盘彻底退出。", ready: "快捷搜索已就绪",
    engineName: "名称", engineUrl: "搜索网址模板", engineUrlHelp: "使用 {query} 表示搜索关键词", engineShort: "简称", engineColor: "颜色", cancel: "取消", save: "保存",
    addEngineTitle: "添加搜索引擎", editEngineTitle: "编辑搜索引擎", edit: "编辑", delete: "删除", noCustomEngines: "暂无自定义引擎", searchIn: "在 {engine} 中搜索…",
    shortcutCall: "{hotkey} 呼出", pressNewHotkey: "请按下新快捷键…", hotkeyUpdated: "唤起快捷键已更新", hotkeyUnavailable: "快捷键已被其他程序占用",
    launchOn: "已开启开机启动", launchOff: "已关闭开机启动", enterQuery: "先输入想搜索的内容", openFailed: "无法打开系统默认浏览器",
    engineSaved: "搜索引擎已保存", engineDeleted: "搜索引擎已删除", invalidEngine: "请输入有效名称，并确保网址以 http:// 或 https:// 开头且包含 {query}",
    deleteConfirm: "确定删除“{name}”吗？", settingsLabel: "设置", hideLabel: "隐藏到托盘", quitLabel: "退出应用", prevEngine: "上一个搜索引擎", nextEngine: "下一个搜索引擎"
  },
  "zh-TW": {
    appName: "尋跡", brandSubtitle: "快速搜尋", eyebrow: "SEARCH ANYWHERE", headline: "此刻，想找什麼？", tagline: "選擇一個入口，然後出發。",
    searchKeyword: "搜尋關鍵字", search: "搜尋", switchEngine: "切換引擎", searchAndHide: "搜尋並隱藏", hideWindow: "隱藏視窗", settings: "偏好設定",
    language: "介面語言", languageDesc: "選擇應用程式顯示語言。", globalHotkey: "全域叫出快速鍵", globalHotkeyDesc: "無論正在使用哪個軟體，都能立即叫出。",
    clickToChange: "點擊修改", launchAtLogin: "開機自動啟動", launchAtLoginDesc: "登入 Windows 後在背景等待叫出。", customEngines: "自訂搜尋引擎",
    customEnginesDesc: "新增任何支援 URL 查詢的網站。", addEngine: "新增引擎", trayNote: "關閉視窗不會結束程式，可從系統匣完全退出。", ready: "快速搜尋已就緒",
    engineName: "名稱", engineUrl: "搜尋網址範本", engineUrlHelp: "使用 {query} 代表搜尋關鍵字", engineShort: "簡稱", engineColor: "顏色", cancel: "取消", save: "儲存",
    addEngineTitle: "新增搜尋引擎", editEngineTitle: "編輯搜尋引擎", edit: "編輯", delete: "刪除", noCustomEngines: "尚無自訂引擎", searchIn: "在 {engine} 中搜尋…",
    shortcutCall: "{hotkey} 叫出", pressNewHotkey: "請按下新的快速鍵…", hotkeyUpdated: "叫出快速鍵已更新", hotkeyUnavailable: "快速鍵已被其他程式占用",
    launchOn: "已開啟開機啟動", launchOff: "已關閉開機啟動", enterQuery: "請先輸入搜尋內容", openFailed: "無法開啟系統預設瀏覽器",
    engineSaved: "搜尋引擎已儲存", engineDeleted: "搜尋引擎已刪除", invalidEngine: "請輸入有效名稱，網址須以 http:// 或 https:// 開頭並包含 {query}",
    deleteConfirm: "確定刪除「{name}」嗎？", settingsLabel: "設定", hideLabel: "隱藏到系統匣", quitLabel: "結束程式", prevEngine: "上一個搜尋引擎", nextEngine: "下一個搜尋引擎"
  },
  en: {
    appName: "Xunji", brandSubtitle: "Quick Search", eyebrow: "SEARCH ANYWHERE", headline: "What are you looking for?", tagline: "Pick an engine and start exploring.",
    searchKeyword: "Search keywords", search: "Search", switchEngine: "Switch engine", searchAndHide: "Search & hide", hideWindow: "Hide window", settings: "Preferences",
    language: "Language", languageDesc: "Choose the display language.", globalHotkey: "Global shortcut", globalHotkeyDesc: "Open Xunji instantly from any application.",
    clickToChange: "Click to change", launchAtLogin: "Launch at startup", launchAtLoginDesc: "Wait in the background after Windows sign-in.", customEngines: "Custom search engines",
    customEnginesDesc: "Add any website that supports URL queries.", addEngine: "Add engine", trayNote: "Closing the window keeps the app running. Quit from the system tray.", ready: "Quick search is ready",
    engineName: "Name", engineUrl: "Search URL template", engineUrlHelp: "Use {query} where the search terms should go", engineShort: "Initials", engineColor: "Color", cancel: "Cancel", save: "Save",
    addEngineTitle: "Add search engine", editEngineTitle: "Edit search engine", edit: "Edit", delete: "Delete", noCustomEngines: "No custom engines yet", searchIn: "Search with {engine}…",
    shortcutCall: "Open with {hotkey}", pressNewHotkey: "Press a new shortcut…", hotkeyUpdated: "Global shortcut updated", hotkeyUnavailable: "That shortcut is used by another app",
    launchOn: "Launch at startup enabled", launchOff: "Launch at startup disabled", enterQuery: "Enter something to search", openFailed: "Could not open your default browser",
    engineSaved: "Search engine saved", engineDeleted: "Search engine deleted", invalidEngine: "Enter a valid name and an http:// or https:// URL containing {query}",
    deleteConfirm: "Delete “{name}”?", settingsLabel: "Settings", hideLabel: "Hide to tray", quitLabel: "Quit", prevEngine: "Previous search engine", nextEngine: "Next search engine"
  },
  ja: {
    appName: "尋跡", brandSubtitle: "クイック検索", eyebrow: "SEARCH ANYWHERE", headline: "何を探しますか？", tagline: "検索エンジンを選んで、探索を始めましょう。",
    searchKeyword: "検索キーワード", search: "検索", switchEngine: "エンジン切替", searchAndHide: "検索して隠す", hideWindow: "ウィンドウを隠す", settings: "設定",
    language: "表示言語", languageDesc: "アプリの表示言語を選択します。", globalHotkey: "グローバルショートカット", globalHotkeyDesc: "どのアプリからでもすぐに呼び出せます。",
    clickToChange: "クリックして変更", launchAtLogin: "自動起動", launchAtLoginDesc: "Windows ログイン後、バックグラウンドで待機します。", customEngines: "カスタム検索エンジン",
    customEnginesDesc: "URL検索に対応するサイトを追加できます。", addEngine: "エンジン追加", trayNote: "ウィンドウを閉じても終了しません。システムトレイから終了できます。", ready: "クイック検索の準備完了",
    engineName: "名前", engineUrl: "検索URLテンプレート", engineUrlHelp: "検索語の位置に {query} を使用", engineShort: "略称", engineColor: "色", cancel: "キャンセル", save: "保存",
    addEngineTitle: "検索エンジンを追加", editEngineTitle: "検索エンジンを編集", edit: "編集", delete: "削除", noCustomEngines: "カスタムエンジンはありません", searchIn: "{engine} で検索…",
    shortcutCall: "{hotkey} で呼び出し", pressNewHotkey: "新しいショートカットを入力…", hotkeyUpdated: "ショートカットを更新しました", hotkeyUnavailable: "他のアプリで使用中のショートカットです",
    launchOn: "自動起動を有効にしました", launchOff: "自動起動を無効にしました", enterQuery: "検索内容を入力してください", openFailed: "既定のブラウザーを開けません",
    engineSaved: "検索エンジンを保存しました", engineDeleted: "検索エンジンを削除しました", invalidEngine: "名前と、{query} を含む http:// または https:// URLを入力してください",
    deleteConfirm: "「{name}」を削除しますか？", settingsLabel: "設定", hideLabel: "トレイに隠す", quitLabel: "終了", prevEngine: "前の検索エンジン", nextEngine: "次の検索エンジン"
  },
  ko: {
    appName: "흔적", brandSubtitle: "빠른 검색", eyebrow: "SEARCH ANYWHERE", headline: "무엇을 찾고 있나요?", tagline: "검색 엔진을 선택하고 탐색을 시작하세요.",
    searchKeyword: "검색어", search: "검색", switchEngine: "엔진 전환", searchAndHide: "검색 후 숨기기", hideWindow: "창 숨기기", settings: "환경 설정",
    language: "표시 언어", languageDesc: "앱에서 사용할 언어를 선택하세요.", globalHotkey: "전역 단축키", globalHotkeyDesc: "어떤 앱에서도 즉시 호출할 수 있습니다.",
    clickToChange: "클릭하여 변경", launchAtLogin: "시작 시 실행", launchAtLoginDesc: "Windows 로그인 후 백그라운드에서 대기합니다.", customEngines: "사용자 검색 엔진",
    customEnginesDesc: "URL 검색을 지원하는 사이트를 추가하세요.", addEngine: "엔진 추가", trayNote: "창을 닫아도 앱은 실행됩니다. 시스템 트레이에서 종료하세요.", ready: "빠른 검색 준비 완료",
    engineName: "이름", engineUrl: "검색 URL 템플릿", engineUrlHelp: "검색어 위치에 {query}를 사용하세요", engineShort: "약칭", engineColor: "색상", cancel: "취소", save: "저장",
    addEngineTitle: "검색 엔진 추가", editEngineTitle: "검색 엔진 편집", edit: "편집", delete: "삭제", noCustomEngines: "사용자 엔진이 없습니다", searchIn: "{engine}에서 검색…",
    shortcutCall: "{hotkey}로 호출", pressNewHotkey: "새 단축키를 누르세요…", hotkeyUpdated: "단축키가 변경되었습니다", hotkeyUnavailable: "다른 앱에서 사용 중인 단축키입니다",
    launchOn: "시작 시 실행을 켰습니다", launchOff: "시작 시 실행을 껐습니다", enterQuery: "검색어를 입력하세요", openFailed: "기본 브라우저를 열 수 없습니다",
    engineSaved: "검색 엔진을 저장했습니다", engineDeleted: "검색 엔진을 삭제했습니다", invalidEngine: "이름과 {query}를 포함하는 http:// 또는 https:// URL을 입력하세요",
    deleteConfirm: "‘{name}’을 삭제할까요?", settingsLabel: "설정", hideLabel: "트레이로 숨기기", quitLabel: "종료", prevEngine: "이전 검색 엔진", nextEngine: "다음 검색 엔진"
  }
};

const $ = (selector) => document.querySelector(selector);
const track = $("#engineTrack");
const input = $("#searchInput");
const searchView = $("#searchView");
const settingsView = $("#settingsView");
const engineDialog = $("#engineDialog");
let settings = { hotkey: "CommandOrControl+Alt+Space", launchAtLogin: false, engine: "google", language: "zh-CN", customEngines: [] };
let selectedIndex = 0;
let recordingHotkey = false;
let toastTimer;

const engines = () => [...BUILTIN_ENGINES, ...settings.customEngines];
const t = (key, values = {}) => {
  let value = I18N[settings.language]?.[key] || I18N.en[key] || key;
  for (const [name, replacement] of Object.entries(values)) value = value.replace(`{${name}}`, replacement);
  return value;
};
const prettyHotkey = (value) => value.replace("CommandOrControl", "Ctrl").replaceAll("+", " + ").replace("PageUp", "Page Up").replace("PageDown", "Page Down");

function applyLanguage() {
  document.documentElement.lang = settings.language;
  document.title = `${t("appName")} · ${t("brandSubtitle")}`;
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  $("#settingsButton").title = t("settingsLabel");
  $("#settingsButton").ariaLabel = t("settingsLabel");
  $("#hideButton").title = t("hideLabel");
  $("#hideButton").ariaLabel = t("hideLabel");
  $("#closeButton").title = t("quitLabel");
  $("#closeButton").ariaLabel = t("quitLabel");
  $("#prevEngine").ariaLabel = t("prevEngine");
  $("#nextEngine").ariaLabel = t("nextEngine");
  $("#shortcutHint").textContent = t("shortcutCall", { hotkey: prettyHotkey(settings.hotkey) });
  $("#languageSelect").value = settings.language;
  renderEngines();
  renderCustomEngines();
}

function visibleIndices() {
  const list = engines();
  const result = [];
  for (let offset = -2; offset <= 2; offset += 1) result.push((selectedIndex + offset + list.length) % list.length);
  return result;
}

function renderEngines() {
  const list = engines();
  track.replaceChildren(...visibleIndices().map((index) => {
    const engine = list[index];
    const button = document.createElement("button");
    const active = index === selectedIndex;
    button.type = "button";
    button.className = `engine-chip${active ? " is-active" : ""}`;
    button.dataset.index = String(index);
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", String(active));
    const logo = document.createElement("span");
    logo.className = "engine-logo";
    logo.style.background = engine.color;
    logo.textContent = engine.short;
    const name = document.createElement("span");
    name.className = "engine-name";
    name.textContent = engine.name;
    button.append(logo, name);
    return button;
  }));
  input.placeholder = t("searchIn", { engine: list[selectedIndex]?.name || "Google" });
}

async function selectEngine(index) {
  const list = engines();
  selectedIndex = (index + list.length) % list.length;
  renderEngines();
  await window.xunji.setEngine(list[selectedIndex].id);
}

function renderCustomEngines() {
  const container = $("#customEngineList");
  if (!settings.customEngines.length) {
    const empty = document.createElement("div");
    empty.className = "empty-engines";
    empty.textContent = t("noCustomEngines");
    container.replaceChildren(empty);
    return;
  }
  container.replaceChildren(...settings.customEngines.map((engine) => {
    const item = document.createElement("div");
    item.className = "custom-engine-item";
    item.innerHTML = `<span class="engine-logo"></span><div class="custom-engine-info"><strong></strong><small></small></div><div class="engine-item-actions"><button class="edit" type="button"></button><button class="delete" type="button"></button></div>`;
    const logo = item.querySelector(".engine-logo");
    logo.style.background = engine.color;
    logo.textContent = engine.short;
    item.querySelector("strong").textContent = engine.name;
    item.querySelector("small").textContent = engine.url;
    item.querySelector(".edit").textContent = t("edit");
    item.querySelector(".delete").textContent = t("delete");
    item.querySelector(".edit").addEventListener("click", () => openEngineDialog(engine));
    item.querySelector(".delete").addEventListener("click", () => deleteEngine(engine));
    return item;
  }));
}

function showToast(message) {
  clearTimeout(toastTimer);
  $("#toast").textContent = message;
  $("#toast").classList.add("is-visible");
  toastTimer = setTimeout(() => $("#toast").classList.remove("is-visible"), 1800);
}

function showSearch() {
  settingsView.hidden = true;
  searchView.hidden = false;
  recordingHotkey = false;
  $("#hotkeyRecorder").classList.remove("is-recording");
  setTimeout(() => input.focus(), 40);
}

function showSettings() {
  searchView.hidden = true;
  settingsView.hidden = false;
  $("#hotkeyDisplay").textContent = prettyHotkey(settings.hotkey);
  $("#launchAtLogin").checked = settings.launchAtLogin;
  renderCustomEngines();
}

function openEngineDialog(engine = null) {
  $("#engineDialogTitle").textContent = t(engine ? "editEngineTitle" : "addEngineTitle");
  $("#engineId").value = engine?.id || "";
  $("#engineName").value = engine?.name || "";
  $("#engineUrl").value = engine?.url || "";
  $("#engineShort").value = engine?.short || "";
  $("#engineColor").value = engine?.color || "#6b5dd3";
  engineDialog.showModal();
  setTimeout(() => $("#engineName").focus(), 30);
}

async function deleteEngine(engine) {
  if (!window.confirm(t("deleteConfirm", { name: engine.name }))) return;
  const result = await window.xunji.saveCustomEngines(settings.customEngines.filter((item) => item.id !== engine.id));
  if (!result.ok) return showToast(result.message);
  settings.customEngines = result.engines;
  if (settings.engine === engine.id) {
    settings.engine = "google";
    await window.xunji.setEngine("google");
  }
  selectedIndex = Math.max(0, engines().findIndex((item) => item.id === settings.engine));
  renderCustomEngines();
  renderEngines();
  showToast(t("engineDeleted"));
}

function acceleratorFromEvent(event) {
  const modifiers = [];
  if (event.ctrlKey || event.metaKey) modifiers.push("CommandOrControl");
  if (event.altKey) modifiers.push("Alt");
  if (event.shiftKey) modifiers.push("Shift");
  let key = event.key;
  if (["Control", "Alt", "Shift", "Meta"].includes(key)) return null;
  if (key === " ") key = "Space";
  if (key.length === 1) key = key.toUpperCase();
  key = ({ ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", "+": "Plus" })[key] || key;
  if (!modifiers.length || key === "Escape") return null;
  return [...modifiers, key].join("+");
}

$("#searchForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query) return showToast(t("enterQuery"));
  const result = await window.xunji.search({ engine: engines()[selectedIndex].id, query });
  if (result.ok) input.value = "";
  else showToast(t("openFailed"));
});
$("#prevEngine").addEventListener("click", () => selectEngine(selectedIndex - 1));
$("#nextEngine").addEventListener("click", () => selectEngine(selectedIndex + 1));
track.addEventListener("click", (event) => { const button = event.target.closest(".engine-chip"); if (button) selectEngine(Number(button.dataset.index)); });
$("#settingsButton").addEventListener("click", showSettings);
$("#backButton").addEventListener("click", showSearch);
$("#hideButton").addEventListener("click", () => window.xunji.hide());
$("#closeButton").addEventListener("click", () => window.xunji.quit());
$("#addEngineButton").addEventListener("click", () => openEngineDialog());
$("#cancelEngine").addEventListener("click", () => engineDialog.close());
$("#cancelEngineX").addEventListener("click", () => engineDialog.close());

$("#engineForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = $("#engineId").value || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const engine = { id, name: $("#engineName").value.trim(), url: $("#engineUrl").value.trim(), short: $("#engineShort").value.trim(), color: $("#engineColor").value };
  if (!engine.name || !engine.short || !/^https?:\/\//i.test(engine.url) || !engine.url.includes("{query}")) return showToast(t("invalidEngine"));
  const next = settings.customEngines.some((item) => item.id === id) ? settings.customEngines.map((item) => item.id === id ? engine : item) : [...settings.customEngines, engine];
  const result = await window.xunji.saveCustomEngines(next);
  if (!result.ok) return showToast(result.message || t("invalidEngine"));
  settings.customEngines = result.engines;
  selectedIndex = Math.max(0, engines().findIndex((item) => item.id === settings.engine));
  engineDialog.close();
  renderCustomEngines();
  renderEngines();
  showToast(t("engineSaved"));
});

$("#languageSelect").addEventListener("change", async (event) => {
  settings.language = event.target.value;
  await window.xunji.setLanguage(settings.language);
  applyLanguage();
});
$("#hotkeyRecorder").addEventListener("click", () => {
  recordingHotkey = true;
  $("#hotkeyRecorder").classList.add("is-recording");
  $("#hotkeyDisplay").textContent = t("pressNewHotkey");
});
$("#launchAtLogin").addEventListener("change", async (event) => {
  const result = await window.xunji.setLaunchAtLogin(event.target.checked);
  settings.launchAtLogin = result.enabled;
  event.target.checked = result.enabled;
  showToast(t(result.enabled ? "launchOn" : "launchOff"));
});

document.addEventListener("keydown", async (event) => {
  if (recordingHotkey) {
    event.preventDefault();
    if (event.key === "Escape") {
      recordingHotkey = false;
      $("#hotkeyRecorder").classList.remove("is-recording");
      $("#hotkeyDisplay").textContent = prettyHotkey(settings.hotkey);
      return;
    }
    const accelerator = acceleratorFromEvent(event);
    if (!accelerator) return;
    const result = await window.xunji.setHotkey(accelerator);
    recordingHotkey = false;
    $("#hotkeyRecorder").classList.remove("is-recording");
    if (result.ok) {
      settings.hotkey = result.hotkey;
      $("#hotkeyDisplay").textContent = prettyHotkey(result.hotkey);
      $("#shortcutHint").textContent = t("shortcutCall", { hotkey: prettyHotkey(result.hotkey) });
      showToast(t("hotkeyUpdated"));
    } else {
      $("#hotkeyDisplay").textContent = prettyHotkey(settings.hotkey);
      showToast(t("hotkeyUnavailable"));
    }
    return;
  }
  if (engineDialog.open) return;
  if (!settingsView.hidden) { if (event.key === "Escape") showSearch(); return; }
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    selectEngine(selectedIndex + (event.key === "ArrowLeft" ? -1 : 1));
  } else if (event.key === "Escape") {
    input.value = "";
    window.xunji.hide();
  }
});

window.xunji.onWindowShown(() => { showSearch(); input.value = ""; });

async function init() {
  settings = await window.xunji.getSettings();
  if (!I18N[settings.language]) settings.language = "zh-CN";
  if (!Array.isArray(settings.customEngines)) settings.customEngines = [];
  selectedIndex = Math.max(0, engines().findIndex((engine) => engine.id === settings.engine));
  $("#hotkeyDisplay").textContent = prettyHotkey(settings.hotkey);
  $("#launchAtLogin").checked = settings.launchAtLogin;
  applyLanguage();
  input.focus();
}

init();
