import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';

const profile = path.resolve(process.env.CODEX_HOME || path.join(os.homedir(), '.codex'));
const target = path.join(profile, 'AGENTS.md');
const source = fs.readFileSync(new URL('../global/AGENTS.md', import.meta.url), 'utf8')
  .replaceAll('\r\n', '\n').trimEnd();
const digest = text => createHash('sha256').update(text).digest('hex');
const begin = '<!-- agents-rules:begin ';
const end = '<!-- agents-rules:end -->';
const managed = `${begin}${digest(source)} -->\n${source}\n${end}\n`;
fs.mkdirSync(profile, { recursive: true });

// 多个项目可能同时使用一个 Codex 配置目录；串行写入，并在替换前复核原文件。
const lock = path.join(profile, '.agents-rules-sync.lock');
fs.closeSync(fs.openSync(lock, 'wx', 0o600));
const temporary = path.join(profile, `.AGENTS-${randomUUID()}.tmp`);
try {
  const stat = fs.lstatSync(target, { throwIfNoEntry: false });
  if (stat && !stat.isFile()) throw new Error(`全局入口不是普通文件，请核对实际目标：${target}`);
  const original = stat ? fs.readFileSync(target) : Buffer.alloc(0);
  const text = new TextDecoder('utf-8', { fatal: true }).decode(original);
  const first = text.indexOf(begin);
  const last = text.indexOf(end);
  let next;
  if (first < 0 && last < 0) {
    // 首次接入时收编已有的相同基线；个人规则和 FastCtx 管理段留在共享段外。
    const fastctx = text.indexOf('<!-- fastctx:begin -->');
    const local = (fastctx < 0 ? text : text.slice(0, fastctx)).replaceAll('\r\n', '\n').trim();
    const adopted = local && (source === local || source.startsWith(local + '\n'));
    const extra = adopted ? (fastctx < 0 ? '' : text.slice(fastctx)) : text;
    next = managed + (extra ? '\n' + extra : '');
  } else {
    const header = /^<!-- agents-rules:begin ([0-9a-f]{64}) -->\r?\n/.exec(text.slice(first));
    if (!header || last <= first || first !== text.lastIndexOf(begin) || last !== text.lastIndexOf(end))
      throw new Error('全局规则标记不完整或重复，请核对本机 AGENTS.md');
    const body = text.slice(first + header[0].length, last).replaceAll('\r\n', '\n').replace(/\n$/, '');
    if (digest(body) !== header[1]) throw new Error('本机共享段有手工修改，请先合并到规则库或移至标记外');
    const suffix = text.slice(last + end.length).replace(/^\r?\n/, '');
    next = text.slice(0, first) + managed + suffix;
  }
  if (next === text) {
    console.log(`全局规则已同步：${target}`);
  } else {
    fs.writeFileSync(temporary, next, { flag: 'wx', mode: stat?.mode ?? 0o600 });
    if (stat ? !fs.readFileSync(target).equals(original) : fs.existsSync(target))
      throw new Error('全局规则已被其他程序修改，请重新运行同步');
    if (stat && first < 0) {
      const backup = path.join(profile, `AGENTS.before-sync-${randomUUID()}.bak`);
      fs.writeFileSync(backup, original, { flag: 'wx', mode: 0o600 });
      console.log(`原文件备份：${backup}`);
    }
    fs.renameSync(temporary, target);
    console.log(`已更新全局规则：${target}`);
  }
} finally {
  try { fs.rmSync(temporary, { force: true }); }
  finally { fs.unlinkSync(lock); }
}
