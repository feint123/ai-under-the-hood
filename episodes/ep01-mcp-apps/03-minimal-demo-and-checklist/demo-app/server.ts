import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  registerAppTool,
  registerAppResource,
  RESOURCE_MIME_TYPE,
} from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";

const __dirname = dirname(fileURLToPath(import.meta.url));
const RESOURCE_URI = "ui://sales-board/view.html";

interface SalesRow {
  id: string;
  region: "华东区" | "华南区" | "华北区";
  city: string;
  revenue: number;
  growth: string;
}

const SALES_DATA: SalesRow[] = [
  { id: "SH-01", region: "华东区", city: "上海", revenue: 780000, growth: "+18%" },
  { id: "HZ-02", region: "华东区", city: "杭州", revenue: 540000, growth: "+24%" },
  { id: "SZ-03", region: "华南区", city: "深圳", revenue: 690000, growth: "+21%" },
  { id: "GZ-04", region: "华南区", city: "广州", revenue: 460000, growth: "+12%" },
  { id: "BJ-05", region: "华北区", city: "北京", revenue: 710000, growth: "+15%" },
];

const server = new McpServer({
  name: "ep01-sales-board",
  version: "1.0.0",
});

// 拍 1：注册 ui:// 静态 HTML 模板资源（含 CSP 白名单）
registerAppResource(
  server,
  "Sales Board View",
  RESOURCE_URI,
  {
    description: "区域销售交互看板（瑞士几何极简风）",
    mimeType: RESOURCE_MIME_TYPE,
  },
  async () => {
    const htmlPath = resolve(__dirname, "dist/index.html");
    const html = existsSync(htmlPath)
      ? readFileSync(htmlPath, "utf-8")
      : "<!doctype html><html><body><p>请先运行 npm run build:ui 构建界面模板。</p></body></html>";

    return {
      contents: [
        {
          uri: RESOURCE_URI,
          mimeType: RESOURCE_MIME_TYPE,
          text: html,
          _meta: {
            ui: {
              csp: {
                connectDomains: [],
                resourceDomains: [],
              },
            },
          },
        },
      ],
    };
  }
);

// 拍 3：面向模型和用户的主工具（结果分流：content 降级摘要 + structuredContent 富数据）
registerAppTool(
  server,
  "query_sales_board",
  {
    title: "打开区域销售看板",
    description: "查询区域销售数据并在支持的客户端中弹出可筛选交互面板。",
    inputSchema: {
      region: z.enum(["全部", "华东区", "华南区", "华北区"]).default("全部"),
    },
    _meta: {
      ui: {
        resourceUri: RESOURCE_URI,
      },
    },
  },
  async ({ region }) => {
    const rows =
      region === "全部" ? SALES_DATA : SALES_DATA.filter((r) => r.region === region);
    const total = rows.reduce((sum, r) => sum + r.revenue, 0);

    return {
      // 给模型看 & 不支持 UI 的宿主自动降级展示（Progressive Enhancement）
      content: [
        {
          type: "text",
          text: `已查询【${region}】共 ${rows.length} 个城市，总营收 ¥${total.toLocaleString()}。`,
        },
      ],
      // 给前端 View 画图与交互使用，避免白白消耗模型 Token
      structuredContent: {
        region,
        total,
        rows,
      },
    };
  }
);

// 拍 4：仅界面可见的 0 Token 筛选工具（visibility: ["app"]，绕过模型直调后端）
registerAppTool(
  server,
  "filter_sales_rows",
  {
    title: "界面内筛选区域数据",
    description: "仅供交互面板内部点击筛选调用，不暴露给大模型，0 Token 消耗。",
    inputSchema: {
      region: z.enum(["全部", "华东区", "华南区", "华北区"]),
    },
    _meta: {
      ui: {
        resourceUri: RESOURCE_URI,
        visibility: ["app"],
      },
    },
  },
  async ({ region }) => {
    const rows =
      region === "全部" ? SALES_DATA : SALES_DATA.filter((r) => r.region === region);
    const total = rows.reduce((sum, r) => sum + r.revenue, 0);

    return {
      content: [{ type: "text", text: `筛选完成：${region}（${rows.length} 条）` }],
      structuredContent: { region, total, rows },
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
