import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "再订货点";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "stock_level",
    description: "再订货点：按参数精确计算，返回详细结果。",
    parameters: {"daily_sales":{"type":"number","required":true,"description":"日均销量"},"lead_days":{"type":"number","description":"采购周期天数，默认7"},"safety_days":{"type":"number","description":"安全库存天数，默认3"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const dailySales = Number(a.daily_sales), leadTime = Number(a.lead_days || 7), safety = Number(a.safety_days || 3);
  const reorder = dailySales * (leadTime + safety);
  return { output: { daily_sales: dailySales, lead_days: leadTime, safety_days: safety, reorder_point: Math.ceil(reorder), note: "再订货点=日均销量×(采购周期+安全天数)。低于该数就补货，避免断货。" } };
})(args),
  }));
}

export { apply, inject, name };
