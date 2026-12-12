import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

// Compile the generated OrderItem and this checkout's runtime into one in-memory program.
const root = fileURLToPath(new URL('../../', import.meta.url));
const {outputFiles} = await build({
  absWorkingDir: root,
  entryPoints: ['examples/order-quantity/main.ts'],
  platform: 'node',
  format: 'cjs',
  bundle: true,
  packages: 'external',
  alias: {
    'teaql-ts': './src/index.ts',
    '@teaql/teaql': './src/index.ts',
    '@teaql/teaql/object-reference': './src/object-reference/index.ts',
  },
  write: false,
});
const child = spawnSync(process.execPath, ['-', ...process.argv.slice(2)], {
  cwd: root,
  input: outputFiles[0].contents,
  stdio: ['pipe', 'inherit', 'inherit'],
});
if (child.error) throw child.error;
process.exitCode = child.status ?? 1;
