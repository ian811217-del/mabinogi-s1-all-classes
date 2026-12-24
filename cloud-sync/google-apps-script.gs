/**
 * 《瑪奇 Mobile》S1 攻略資料庫 — 免密碼簡易帳號雲端同步後端（Google Apps Script）
 *
 * 功能：將每位玩家的個人進度 JSON（mabi_s1_*）即時存成你 GitHub 倉庫
 *       `user-data` 分支底下的 `users/<帳號>.json`（不觸發 GitHub Pages 重建）。
 *
 * 【2 分鐘部署步驟】
 * 1. 前往 https://script.google.com/ → 點「新增專案」→ 將本檔案全部程式碼貼上並儲存。
 * 2. 左側「專案設定（齒輪）」→ 最下方「指令碼屬性」→ 新增屬性：
 *      屬性名稱：GITHUB_TOKEN
 *      屬性值：你的 GitHub Fine-grained PAT（僅勾選 mabinogi-s1-all-classes 的 Contents: Read and write）
 * 3. 右上角「部署」→「新增部署作業」→ 類型選「網頁應用程式」：
 *      執行身分：我
 *      誰可以存取：所有人
 *    點「部署」並授權完成 → 複製產生的 `https://script.google.com/macros/s/.../exec` 網址！
 */

const GITHUB_OWNER = 'ian811217-del';
const GITHUB_REPO = 'mabinogi-s1-all-classes';
const GITHUB_BRANCH = 'user-data';
const MAX_PAYLOAD_BYTES = 300 * 1024; // 單一帳號上限 300 KB
const EXCLUDED_KEYS = {
  mabi_s1_cloud_account_v1: true,
  mabi_s1_cloud_meta_v1: true,
  mabi_s1_cloud_api_v1: true
};

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getToken() {
  return PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN') || '';
}

function sanitizeAccount(raw) {
  const s = String(raw || '').trim();
  if (!s) return { ok: false, error: '請輸入帳號名稱。' };
  const normalized = s.replace(/[A-Z]/g, ch => ch.toLowerCase());
  if (normalized.length < 2 || normalized.length > 24) {
    return { ok: false, error: '帳號名稱長度需為 2～24 個字元。' };
  }
  if (!/^[a-z0-9_\-\u4e00-\u9fff]+$/.test(normalized)) {
    return { ok: false, error: '帳號名稱僅支援中文、英文、數字、底線(_)與減號(-)。' };
  }
  return { ok: true, account: normalized };
}

function filterSyncData(rawData) {
  const clean = {};
  if (!rawData || typeof rawData !== 'object') return clean;
  Object.keys(rawData).forEach(function (k) {
    if (k.indexOf('mabi_s1_') === 0 && !EXCLUDED_KEYS[k] && typeof rawData[k] === 'string') {
      clean[k] = rawData[k];
    }
  });
  return clean;
}

function ghFileUrl(account) {
  return 'https://api.github.com/repos/' + GITHUB_OWNER + '/' + GITHUB_REPO +
    '/contents/users/' + encodeURIComponent(account) + '.json';
}

function ghHeaders(token) {
  return {
    Authorization: 'Bearer ' + token,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };
}

function ghGetUserFile(token, account) {
  const url = ghFileUrl(account) + '?ref=' + encodeURIComponent(GITHUB_BRANCH);
  const res = UrlFetchApp.fetch(url, {
    method: 'get',
    headers: ghHeaders(token),
    muteHttpExceptions: true
  });
  const code = res.getResponseCode();
  if (code === 404) return { exists: false };
  if (code !== 200) {
    return { exists: false, error: 'GitHub 讀取失敗（HTTP ' + code + '）' };
  }
  const body = JSON.parse(res.getContentText('UTF-8'));
  const rawB64 = String(body.content || '').replace(/\s+/g, '');
  const bytes = Utilities.base64Decode(rawB64);
  const text = Utilities.newBlob(bytes).getDataAsString('UTF-8');
  const parsed = JSON.parse(text);
  return { exists: true, sha: body.sha, record: parsed };
}

function ghPutUserFile(token, account, record, sha, commitMsg) {
  const jsonText = JSON.stringify(record, null, 2);
  const bytes = Utilities.newBlob(jsonText, 'application/json; charset=utf-8').getBytes();
  if (bytes.length > MAX_PAYLOAD_BYTES) {
    return { ok: false, error: '資料量超過 300 KB 上限，無法儲存。' };
  }
  const payload = {
    message: commitMsg,
    content: Utilities.base64Encode(bytes),
    branch: GITHUB_BRANCH
  };
  if (sha) payload.sha = sha;

  const res = UrlFetchApp.fetch(ghFileUrl(account), {
    method: 'put',
    contentType: 'application/json',
    headers: ghHeaders(token),
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
  const code = res.getResponseCode();
  if (code === 200 || code === 201) {
    return { ok: true, code: code };
  }
  return { ok: false, code: code, error: 'GitHub 寫入失敗（HTTP ' + code + '）' };
}

function doGet() {
  const token = getToken();
  return jsonOut({
    ok: true,
    service: 'mabi-s1-cloud-sync',
    repo: GITHUB_OWNER + '/' + GITHUB_REPO,
    branch: GITHUB_BRANCH,
    tokenConfigured: !!token
  });
}

function doPost(e) {
  try {
    const token = getToken();
    if (!token) {
      return jsonOut({ ok: false, code: 'NO_TOKEN', error: '後端尚未設定 GITHUB_TOKEN 指令碼屬性。' });
    }

    const rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const req = JSON.parse(rawBody);
    const action = String(req.action || '').trim();

    if (action === 'ping') {
      return jsonOut({ ok: true, repo: GITHUB_OWNER + '/' + GITHUB_REPO, branch: GITHUB_BRANCH });
    }

    const chk = sanitizeAccount(req.account);
    if (!chk.ok) return jsonOut({ ok: false, code: 'INVALID_ACCOUNT', error: chk.error });
    const account = chk.account;

    if (action === 'register') {
      const cur = ghGetUserFile(token, account);
      if (cur.error) return jsonOut({ ok: false, error: cur.error });
      if (cur.exists) {
        return jsonOut({
          ok: false,
          code: 'EXISTS',
          error: '帳號「' + account + '」已被註冊，請直接切換「登入帳號」或改用其他代號。'
        });
      }
      const now = new Date().toISOString();
      const data = filterSyncData(req.data);
      const record = {
        account: account,
        version: String(req.version || 'v10.3'),
        createdAt: now,
        updatedAt: now,
        data: data
      };
      const wr = ghPutUserFile(token, account, record, null, 'cloud-sync: register ' + account);
      if (!wr.ok) return jsonOut({ ok: false, error: wr.error });
      return jsonOut({
        ok: true,
        account: account,
        createdAt: now,
        updatedAt: now,
        count: Object.keys(data).length
      });
    }

    if (action === 'login') {
      const cur = ghGetUserFile(token, account);
      if (cur.error) return jsonOut({ ok: false, error: cur.error });
      if (!cur.exists) {
        return jsonOut({
          ok: false,
          code: 'NOT_FOUND',
          error: '找不到帳號「' + account + '」，請確認名稱或切換「註冊新帳號」。'
        });
      }
      const rec = cur.record || {};
      return jsonOut({
        ok: true,
        account: account,
        createdAt: rec.createdAt || '',
        updatedAt: rec.updatedAt || '',
        data: filterSyncData(rec.data)
      });
    }

    if (action === 'save') {
      const now = new Date().toISOString();
      const data = filterSyncData(req.data);
      const count = Object.keys(data).length;

      // 最多重試 1 次，避免兩台裝置同時存檔造成 GitHub 409 SHA 衝突
      for (var attempt = 0; attempt < 2; attempt++) {
        const cur = ghGetUserFile(token, account);
        if (cur.error) return jsonOut({ ok: false, error: cur.error });
        const createdAt = (cur.exists && cur.record && cur.record.createdAt) ? cur.record.createdAt : now;
        const record = {
          account: account,
          version: String(req.version || 'v10.3'),
          createdAt: createdAt,
          updatedAt: now,
          data: data
        };
        const wr = ghPutUserFile(token, account, record, cur.exists ? cur.sha : null, 'cloud-sync: update ' + account);
        if (wr.ok) {
          return jsonOut({ ok: true, account: account, updatedAt: now, count: count });
        }
        if (wr.code !== 409) {
          return jsonOut({ ok: false, error: wr.error });
        }
      }
      return jsonOut({ ok: false, error: '同步寫入衝突，請稍後再試一次。' });
    }

    return jsonOut({ ok: false, code: 'BAD_ACTION', error: '不支援的操作指令：' + action });
  } catch (err) {
    return jsonOut({ ok: false, error: '伺服器處理失敗：' + (err && err.message ? err.message : String(err)) });
  }
}
