const { app, BrowserWindow, globalShortcut, ipcMain, Menu, nativeImage, shell, Tray } = require("electron");
const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_SETTINGS = { hotkey: "CommandOrControl+Alt+Space", launchAtLogin: false, engine: "google", language: "zh-CN", customEngines: [] };
const SEARCH_URLS = {
  google: "https://www.google.com/search?q={query}",
  bing: "https://www.bing.com/search?q={query}",
  baidu: "https://www.baidu.com/s?wd={query}",
  duckduckgo: "https://duckduckgo.com/?q={query}",
  github: "https://github.com/search?q={query}",
  bilibili: "https://search.bilibili.com/all?keyword={query}",
};
const TRAY_I18N = {
  "zh-CN": { open: "打开寻迹", shortcut: "快捷键", quit: "退出", call: "呼出" },
  "zh-TW": { open: "開啟尋跡", shortcut: "快速鍵", quit: "結束", call: "叫出" },
  en: { open: "Open Xunji", shortcut: "Shortcut", quit: "Quit", call: "to open" },
  ja: { open: "尋跡を開く", shortcut: "ショートカット", quit: "終了", call: "で呼び出し" },
  ko: { open: "흔적 열기", shortcut: "단축키", quit: "종료", call: "로 호출" },
};

let mainWindow;
let tray;
let settings;
let quitting = false;
const smokeTest = process.argv.includes("--smoke-test");
const startHidden = process.argv.includes("--hidden") || smokeTest;

function settingsPath() { return path.join(app.getPath("userData"), "settings.json"); }
function sanitizeCustomEngines(value) {
  if (!Array.isArray(value) || value.length > 20) return null;
  const ids = new Set(Object.keys(SEARCH_URLS));
  const clean = [];
  for (const item of value) {
    if (!item || typeof item !== "object") return null;
    const engine = {
      id: String(item.id || "").trim(), name: String(item.name || "").trim(),
      url: String(item.url || "").trim(), short: String(item.short || "").trim(), color: String(item.color || "").trim(),
    };
    if (!/^custom-[a-z0-9-]+$/i.test(engine.id) || ids.has(engine.id) || !engine.name || engine.name.length > 30 || !engine.short || Array.from(engine.short).length > 2 || engine.url.length > 500 || !engine.url.includes("{query}") || !/^#[0-9a-f]{6}$/i.test(engine.color)) return null;
    try {
      const parsed = new URL(engine.url.replaceAll("{query}", "test"));
      if (!["http:", "https:"].includes(parsed.protocol)) return null;
    } catch { return null; }
    ids.add(engine.id);
    clean.push(engine);
  }
  return clean;
}
function loadSettings() {
  try {
    const loaded = { ...DEFAULT_SETTINGS, ...JSON.parse(fs.readFileSync(settingsPath(), "utf8")) };
    loaded.customEngines = sanitizeCustomEngines(loaded.customEngines) || [];
    if (!TRAY_I18N[loaded.language]) loaded.language = "zh-CN";
    return loaded;
  }
  catch { return { ...DEFAULT_SETTINGS }; }
}
function saveSettings() {
  fs.mkdirSync(path.dirname(settingsPath()), { recursive: true });
  fs.writeFileSync(settingsPath(), JSON.stringify(settings, null, 2));
}
function loginExecutablePath() { return process.env.PORTABLE_EXECUTABLE_FILE || process.execPath; }
function showWindow() {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.center();
  mainWindow.show();
  mainWindow.focus();
  mainWindow.webContents.send("window-shown");
}
function hideWindow() { if (mainWindow) mainWindow.hide(); }
function registerHotkey(accelerator) {
  globalShortcut.unregisterAll();
  try {
    return globalShortcut.register(accelerator, () => {
      if (mainWindow?.isVisible()) hideWindow();
      else showWindow();
    });
  } catch { return false; }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 780, height: 620, show: false, frame: false, transparent: true,
    resizable: false, maximizable: false, fullscreenable: false,
    skipTaskbar: true, alwaysOnTop: true, backgroundColor: "#00000000",
    icon: path.join(__dirname, "assets", "icon.png"),
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true, nodeIntegration: false, sandbox: true,
    },
  });
  mainWindow.loadFile("index.html");
  mainWindow.on("close", (event) => {
    if (!quitting) { event.preventDefault(); hideWindow(); }
  });
  mainWindow.once("ready-to-show", () => {
    if (!startHidden) showWindow();
  });
}

function trayMenu() {
  const text = TRAY_I18N[settings.language] || TRAY_I18N.en;
  return Menu.buildFromTemplate([
    { label: text.open, click: showWindow },
    { label: `${text.shortcut}: ${settings.hotkey}`, enabled: false },
    { type: "separator" },
    { label: text.quit, click: () => { quitting = true; app.quit(); } },
  ]);
}
function createTray() {
  const trayIcon = nativeImage.createFromPath(path.join(__dirname, "assets", "icon.png")).resize({ width: 20, height: 20 });
  tray = new Tray(trayIcon);
  const text = TRAY_I18N[settings.language] || TRAY_I18N.en;
  tray.setToolTip(`${text.open} · ${settings.hotkey} ${text.call}`);
  tray.setContextMenu(trayMenu());
  tray.on("double-click", showWindow);
}
function refreshTray() {
  const text = TRAY_I18N[settings.language] || TRAY_I18N.en;
  tray?.setToolTip(`${text.open} · ${settings.hotkey} ${text.call}`);
  tray?.setContextMenu(trayMenu());
}

function registerIpc() {
  ipcMain.handle("get-settings", () => ({ ...settings }));
  ipcMain.handle("set-engine", (_event, engine) => {
    const exists = SEARCH_URLS[engine] || settings.customEngines.some((item) => item.id === engine);
    if (exists) { settings.engine = engine; saveSettings(); }
    return { ok: true };
  });
  ipcMain.handle("set-language", (_event, language) => {
    if (!TRAY_I18N[language]) return { ok: false };
    settings.language = language;
    saveSettings();
    refreshTray();
    return { ok: true, language };
  });
  ipcMain.handle("save-custom-engines", (_event, engines) => {
    const clean = sanitizeCustomEngines(engines);
    if (!clean) return { ok: false, message: "Invalid custom engine configuration" };
    settings.customEngines = clean;
    if (!SEARCH_URLS[settings.engine] && !clean.some((item) => item.id === settings.engine)) settings.engine = "google";
    saveSettings();
    return { ok: true, engines: clean };
  });
  ipcMain.handle("set-hotkey", (_event, accelerator) => {
    if (typeof accelerator !== "string" || accelerator.length > 80) return { ok: false, message: "这个快捷键不可用" };
    const previous = settings.hotkey;
    if (!registerHotkey(accelerator)) {
      registerHotkey(previous);
      return { ok: false, message: "快捷键已被其他程序占用" };
    }
    settings.hotkey = accelerator;
    saveSettings();
    refreshTray();
    return { ok: true, hotkey: accelerator };
  });
  ipcMain.handle("set-launch-at-login", (_event, enabled) => {
    const loginPath = loginExecutablePath();
    app.setLoginItemSettings({ openAtLogin: Boolean(enabled), path: loginPath, args: ["--hidden"] });
    settings.launchAtLogin = app.getLoginItemSettings({ path: loginPath, args: ["--hidden"] }).openAtLogin;
    saveSettings();
    return { enabled: settings.launchAtLogin };
  });
  ipcMain.handle("search", async (_event, payload) => {
    const customEngine = settings.customEngines.find((item) => item.id === payload?.engine);
    const engineUrl = SEARCH_URLS[payload?.engine] || customEngine?.url;
    const query = typeof payload?.query === "string" ? payload.query.trim() : "";
    if (!engineUrl || !query || query.length > 2000) return { ok: false, message: "搜索内容无效" };
    try {
      const target = engineUrl.replaceAll("{query}", encodeURIComponent(query));
      const parsed = new URL(target);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Unsupported URL protocol");
      await shell.openExternal(parsed.toString());
      setTimeout(hideWindow, 80);
      return { ok: true };
    } catch { return { ok: false, message: "无法打开系统默认浏览器" }; }
  });
  ipcMain.on("hide-window", hideWindow);
  ipcMain.on("quit-app", () => { quitting = true; app.quit(); });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) app.quit();
else {
  app.on("second-instance", showWindow);
  app.whenReady().then(() => {
    app.setAppUserModelId("com.xunji.search");
    settings = loadSettings();
    registerIpc();
    createWindow();
    createTray();
    let hotkeyReady = registerHotkey(settings.hotkey);
    if (!hotkeyReady) {
      settings.hotkey = "CommandOrControl+Shift+Space";
      hotkeyReady = registerHotkey(settings.hotkey);
      saveSettings();
      refreshTray();
    }
    if (smokeTest) {
      mainWindow.webContents.once("did-finish-load", () => {
        setTimeout(async () => {
          const ui = await mainWindow.webContents.executeJavaScript(`({
            title: document.title,
            engines: document.querySelectorAll('.engine-chip').length,
            activeEngine: document.querySelector('.engine-chip.is-active')?.textContent,
            placeholder: document.querySelector('#searchInput')?.placeholder,
            bridgeReady: typeof window.xunji?.search === 'function',
            customEngineBridge: typeof window.xunji?.saveCustomEngines === 'function',
            languageOptions: document.querySelectorAll('#languageSelect option').length,
            i18nElements: document.querySelectorAll('[data-i18n]').length
          })`);
          if (process.env.XUNJI_CAPTURE) {
            const screenshot = await mainWindow.capturePage();
            fs.writeFileSync(process.env.XUNJI_CAPTURE, screenshot.toPNG());
          }
          if (process.env.XUNJI_CAPTURE_SETTINGS) {
            mainWindow.webContents.setBackgroundThrottling(false);
            await mainWindow.webContents.executeJavaScript(`document.querySelector('#settingsButton').click()`);
            mainWindow.showInactive();
            await new Promise((resolve) => setTimeout(resolve, 120));
            ui.settingsState = await mainWindow.webContents.executeJavaScript(`({ searchHidden: document.querySelector('#searchView').hidden, settingsHidden: document.querySelector('#settingsView').hidden })`);
            const screenshot = await mainWindow.capturePage();
            fs.writeFileSync(process.env.XUNJI_CAPTURE_SETTINGS, screenshot.toPNG());
          }
          const originalLanguage = settings.language;
          ui.englishHeadline = await mainWindow.webContents.executeJavaScript(`(async () => {
            const select = document.querySelector('#languageSelect');
            select.value = 'en';
            select.dispatchEvent(new Event('change', { bubbles: true }));
            await new Promise((resolve) => setTimeout(resolve, 100));
            const headline = document.querySelector('[data-i18n="headline"]').textContent;
            select.value = ${JSON.stringify(originalLanguage)};
            select.dispatchEvent(new Event('change', { bubbles: true }));
            await new Promise((resolve) => setTimeout(resolve, 100));
            return headline;
          })()`);
          const customEngineValidation = Boolean(sanitizeCustomEngines([{ id: "custom-test", name: "Test", url: "https://example.com/?q={query}", short: "T", color: "#123456" }])) && sanitizeCustomEngines([{ id: "bad", name: "Bad", url: "file:///{query}", short: "B", color: "#123456" }]) === null;
          console.log(JSON.stringify({ hotkeyReady, customEngineValidation, ui }));
          quitting = true;
          app.quit();
        }, 500);
      });
    }
  });
}
app.on("window-all-closed", () => {});
app.on("will-quit", () => globalShortcut.unregisterAll());
