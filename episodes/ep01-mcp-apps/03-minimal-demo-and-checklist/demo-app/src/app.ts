import { App } from "@modelcontextprotocol/ext-apps";

interface SalesRow {
  id: string;
  region: string;
  city: string;
  revenue: number;
  growth: string;
}

interface BoardPayload {
  region: string;
  total: number;
  rows: SalesRow[];
}

const app = new App({ name: "ep01-sales-board", version: "1.0.0" });
const selectedIds = new Set<string>();
let currentRegion = "全部";

const rowsBody = document.getElementById("rows-body")!;
const statusText = document.getElementById("status-text")!;
const regionTabs = document.getElementById("region-tabs")!;

function renderBoard(payload: BoardPayload) {
  currentRegion = payload.region;
  rowsBody.replaceChildren();

  for (const row of payload.rows) {
    const tr = document.createElement("tr");

    const tdCheck = document.createElement("td");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = selectedIds.has(row.id);
    cb.addEventListener("change", () => {
      if (cb.checked) selectedIds.add(row.id);
      else selectedIds.delete(row.id);
    });
    tdCheck.appendChild(cb);

    const tdCity = document.createElement("td");
    tdCity.textContent = row.city;

    const tdRegion = document.createElement("td");
    tdRegion.textContent = row.region;

    const tdRev = document.createElement("td");
    tdRev.textContent = `¥${row.revenue.toLocaleString()}`;

    const tdGrowth = document.createElement("td");
    tdGrowth.textContent = row.growth;

    tr.append(tdCheck, tdCity, tdRegion, tdRev, tdGrowth);
    rowsBody.appendChild(tr);
  }

  statusText.textContent = `当前：${payload.region} · 总营收 ¥${payload.total.toLocaleString()}`;
}

// 拍 3：接收宿主推送的 structuredContent
app.ontoolresult = (result) => {
  const data = result.structuredContent as BoardPayload | undefined;
  if (data?.rows) {
    renderBoard(data);
  }
};

// 拍 4：界面内点击筛选 → 走 visibility: ["app"] 工具（0 Token 隐身直调后端）
regionTabs.addEventListener("click", async (event) => {
  const btn = (event.target as HTMLElement).closest("button[data-region]") as HTMLButtonElement | null;
  if (!btn) return;
  const region = btn.dataset.region ?? "全部";

  regionTabs.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  statusText.textContent = "0 Token 直调后端刷新中...";

  const res = await app.callServerTool({
    name: "filter_sales_rows",
    arguments: { region },
  });
  const data = res.structuredContent as BoardPayload | undefined;
  if (data?.rows) {
    renderBoard(data);
  }
});

// 拍 5：静默同步干净的结构化决策给 AI（遵守 OWASP 防注入铁律）
document.getElementById("btn-sync")?.addEventListener("click", async () => {
  const fact = {
    selectedRegion: currentRegion,
    selectedCityIds: Array.from(selectedIds),
  };
  await app.updateModelContext({
    content: [{ type: "text", text: JSON.stringify(fact) }],
  });
  statusText.textContent = `已静默同步 ${selectedIds.size} 项决策到 AI 上下文`;
});

// 拍 6a：向聊天流发送消息推进下一步对话
document.getElementById("btn-ask")?.addEventListener("click", async () => {
  const ids = Array.from(selectedIds);
  await app.updateModelContext({
    content: [
      {
        type: "text",
        text: JSON.stringify({ selectedRegion: currentRegion, selectedCityIds: ids }),
      },
    ],
  });
  await app.sendMessage({
    role: "user",
    content: [
      {
        type: "text",
        text:
          ids.length > 0
            ? `请基于我刚勾选的城市（${ids.join(", ")}）给出下季度增长建议。`
            : `请分析当前【${currentRegion}】的整体销售表现。`,
      },
    ],
  });
});

// 拍 6b：申请切换全屏操作台
document.getElementById("btn-fullscreen")?.addEventListener("click", async () => {
  await app.requestDisplayMode({ mode: "fullscreen" });
});

// 拍 2：与 Host 建立 postMessage JSON-RPC 连接并自动完成 ui/initialize 握手
await app.connect();
