import { joinBase } from "~/utils"

export const useCDN = () => {
  const static_path = joinBase("static")

  const katexCSSPath = () => `${static_path}/katex/katex.min.css`

  const mermaidJSPath = () => `${static_path}/mermaid/mermaid.min.js`

  return {
    katexCSSPath,
    mermaidJSPath,
  }
}
