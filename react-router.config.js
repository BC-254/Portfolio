import { vercelPreset } from '@vercel/react-router/vite';

/** @type {import('@react-router/dev/config').Config} */
export default {
  appDirectory: 'src',
  ssr: true,
  presets: [vercelPreset()],
  future: {
    v8_viteEnvironmentApi: true,
  },
};

