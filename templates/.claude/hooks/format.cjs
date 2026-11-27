// 改完文件后用项目自带的 prettier 格式化；项目没装 prettier 就什么都不做。
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  const file = JSON.parse(input).tool_input?.file_path;
  const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const prettier = path.join(root, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
  if (!file || !fs.existsSync(prettier)) return;
  const result = spawnSync(process.execPath, [prettier, '--write', '--ignore-unknown', file], {
    cwd: root,
    stdio: 'inherit',
  });
  process.exitCode = result.status ?? 1;
});
