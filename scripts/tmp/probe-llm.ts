// TB 06/12 — thăm dò LLM còn nghẽn 429 không (1 call nhỏ, in kết quả thoát)
import { llm } from "@/lib/agents/llm"

async function main() {
  const t0 = Date.now()
  try {
    const out = await llm({ messages: [{ role: "user", content: "Trả lời đúng 1 từ: OK" }] })
    console.log(`ALIVE (${Math.round((Date.now() - t0) / 1000)}s): ${out.slice(0, 30)}`)
    process.exit(0)
  } catch (e) {
    console.log(`DEAD (${Math.round((Date.now() - t0) / 1000)}s): ${(e as Error).message.slice(0, 80)}`)
    process.exit(1)
  }
}

main()
