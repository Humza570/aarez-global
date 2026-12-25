/** @type {import('next').NextConfig} */
// Node 24 does not allow worker threads for Turbopack plugins and warns about it,
// so the setting is applied only on older versions such as the Node 22 host.
const oldNode = Number(process.versions.node.split(".")[0]) < 24;

const nextConfig = oldNode
  ? { experimental: { turbopackPluginRuntimeStrategy: "workerThreads" } }
  : {};

export default nextConfig;
