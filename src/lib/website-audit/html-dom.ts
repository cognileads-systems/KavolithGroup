/**
 * Lightweight, zero-dependency, Cloudflare-Workers-compatible HTML tokenizer and DOM tree builder.
 * Handles HTML comments, rawtext elements (<script>, <style>, <noscript>, <textarea>, <title>),
 * quoted/unquoted/boolean attributes with special characters (including '>' inside quotes),
 * void elements, and malformed/unclosed markup without regex fragility.
 */

export interface HtmlTextNode {
  type: "text";
  value: string;
}

export interface HtmlElementNode {
  type: "element";
  tag: string;
  attrs: Record<string, string>;
  children: Array<HtmlElementNode | HtmlTextNode>;
  parent: HtmlElementNode | null;
}

export interface HtmlDocument {
  root: HtmlElementNode;
  findAll(predicate: (el: HtmlElementNode) => boolean): HtmlElementNode[];
  byTag(tagName: string): HtmlElementNode[];
  firstByTag(tagName: string): HtmlElementNode | null;
}

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

const RAW_TEXT_TAGS = new Set(["script", "style", "textarea", "title", "noscript"]);

const NAMED_ENTITIES: Record<string, string> = {
  nbsp: " ",
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  ndash: "–",
  mdash: "—",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
  copy: "©",
  reg: "®",
  trade: "™",
  hellip: "…",
};

export function decodeHtmlEntities(raw: string): string {
  return raw.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (full, entity: string) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const code = Number.parseInt(entity.slice(2), 16);
      if (Number.isFinite(code) && code > 0 && code <= 0x10ffff) {
        return String.fromCodePoint(code);
      }
      return full;
    }
    if (entity.startsWith("#")) {
      const code = Number.parseInt(entity.slice(1), 10);
      if (Number.isFinite(code) && code > 0 && code <= 0x10ffff) {
        return String.fromCodePoint(code);
      }
      return full;
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? full;
  });
}

export function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function getElementText(
  el: HtmlElementNode,
  opts?: { skipInvisibleTags?: boolean },
): string {
  const parts: string[] = [];
  const skipHidden = opts?.skipInvisibleTags ?? false;

  const walk = (node: HtmlElementNode | HtmlTextNode) => {
    if (node.type === "text") {
      parts.push(node.value);
      return;
    }
    if (skipHidden && (node.tag === "script" || node.tag === "style" || node.tag === "svg")) {
      return;
    }
    for (const child of node.children) {
      walk(child);
    }
  };

  walk(el);
  return normalizeWhitespace(parts.join(" "));
}

export function hasAncestorTag(el: HtmlElementNode, tagName: string): boolean {
  const target = tagName.toLowerCase();
  let curr = el.parent;
  while (curr) {
    if (curr.tag === target) return true;
    curr = curr.parent;
  }
  return false;
}

export function isHiddenByAncestry(el: HtmlElementNode): boolean {
  let curr: HtmlElementNode | null = el;
  while (curr) {
    if (curr.attrs["aria-hidden"]?.toLowerCase() === "true") return true;
    if ("hidden" in curr.attrs) return true;
    const style = curr.attrs.style?.toLowerCase().replace(/\s+/g, "") ?? "";
    if (style.includes("display:none") || style.includes("visibility:hidden")) return true;
    curr = curr.parent;
  }
  return false;
}

function isWhitespace(ch: string): boolean {
  return ch === " " || ch === "\t" || ch === "\n" || ch === "\r" || ch === "\f";
}

function isAsciiLetter(ch: string): boolean {
  const code = ch.charCodeAt(0);
  return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}

/**
 * Parses an HTML string into a resilient DOM node tree with quote-aware attribute parsing
 * and full HTML comment / raw-text isolation.
 */
export function parseHtmlDocument(html: string): HtmlDocument {
  const root: HtmlElementNode = {
    type: "element",
    tag: "#document",
    attrs: {},
    children: [],
    parent: null,
  };

  const stack: HtmlElementNode[] = [root];
  const len = html.length;
  let i = 0;

  const appendText = (rawText: string) => {
    if (!rawText) return;
    const decoded = decodeHtmlEntities(rawText);
    const parent = stack[stack.length - 1];
    const last = parent.children[parent.children.length - 1];
    if (last && last.type === "text") {
      last.value += decoded;
    } else {
      parent.children.push({ type: "text", value: decoded });
    }
  };

  while (i < len) {
    const ltIdx = html.indexOf("<", i);
    if (ltIdx === -1) {
      appendText(html.slice(i));
      break;
    }

    if (ltIdx > i) {
      appendText(html.slice(i, ltIdx));
    }

    // 1. HTML comment: <!-- ... -->
    if (html.startsWith("<!--", ltIdx)) {
      const endComment = html.indexOf("-->", ltIdx + 4);
      i = endComment === -1 ? len : endComment + 3;
      continue;
    }

    // 2. DOCTYPE / CDATA / Processing Instruction: <!...> or <?...>
    const nextChar = html[ltIdx + 1] ?? "";
    if (nextChar === "!" || nextChar === "?") {
      if (html.slice(ltIdx, ltIdx + 9).toUpperCase() === "<![CDATA[") {
        const endCdata = html.indexOf("]]>", ltIdx + 9);
        const text = endCdata === -1 ? html.slice(ltIdx + 9) : html.slice(ltIdx + 9, endCdata);
        appendText(text);
        i = endCdata === -1 ? len : endCdata + 3;
      } else {
        const endDecl = html.indexOf(">", ltIdx + 2);
        i = endDecl === -1 ? len : endDecl + 1;
      }
      continue;
    }

    // 3. Closing tag: </tagName ...>
    if (nextChar === "/") {
      const afterSlash = html[ltIdx + 2] ?? "";
      if (!isAsciiLetter(afterSlash)) {
        // Bogus comment until '>'
        const endBogus = html.indexOf(">", ltIdx + 2);
        i = endBogus === -1 ? len : endBogus + 1;
        continue;
      }
      let p = ltIdx + 2;
      while (p < len && !isWhitespace(html[p]) && html[p] !== ">") p++;
      const closeTag = html.slice(ltIdx + 2, p).toLowerCase();
      const endTag = html.indexOf(">", p);
      i = endTag === -1 ? len : endTag + 1;

      if (!VOID_TAGS.has(closeTag)) {
        for (let s = stack.length - 1; s >= 1; s--) {
          if (stack[s].tag === closeTag) {
            stack.length = s;
            break;
          }
        }
      }
      continue;
    }

    // 4. Not an opening ASCII tag (e.g., "< 5" in text)
    if (!isAsciiLetter(nextChar)) {
      appendText("<");
      i = ltIdx + 1;
      continue;
    }

    // 5. Parse tag name and attributes safely (respecting quoted strings with '>' or '/')
    let p = ltIdx + 1;
    while (p < len && !isWhitespace(html[p]) && html[p] !== ">" && html[p] !== "/") {
      p++;
    }
    const tagName = html.slice(ltIdx + 1, p).toLowerCase();
    const attrs: Record<string, string> = {};
    let selfClosing = false;

    while (p < len) {
      while (p < len && isWhitespace(html[p])) p++;
      if (p >= len) break;

      if (html[p] === ">") {
        p++;
        break;
      }

      if (html[p] === "/") {
        if (html[p + 1] === ">") {
          selfClosing = true;
          p += 2;
          break;
        }
        p++;
        continue;
      }

      // Attribute name
      const nameStart = p;
      while (
        p < len &&
        !isWhitespace(html[p]) &&
        html[p] !== "=" &&
        html[p] !== ">" &&
        html[p] !== "/"
      ) {
        p++;
      }
      const attrName = html.slice(nameStart, p).toLowerCase();
      if (!attrName) {
        p++;
        continue;
      }

      while (p < len && isWhitespace(html[p])) p++;

      let attrValue = "";
      if (p < len && html[p] === "=") {
        p++;
        while (p < len && isWhitespace(html[p])) p++;

        if (p < len && (html[p] === '"' || html[p] === "'")) {
          const quote = html[p];
          p++;
          const valStart = p;
          while (p < len && html[p] !== quote) {
            p++;
          }
          attrValue = decodeHtmlEntities(html.slice(valStart, p));
          if (p < len && html[p] === quote) p++;
        } else {
          const valStart = p;
          while (p < len && !isWhitespace(html[p]) && html[p] !== ">") {
            p++;
          }
          attrValue = decodeHtmlEntities(html.slice(valStart, p));
        }
      }

      if (!(attrName in attrs)) {
        attrs[attrName] = attrValue;
      }
    }

    if (tagName === "body") {
      // Implicitly close unclosed <head> in HTML5 if missing </head>
      for (let s = stack.length - 1; s >= 1; s--) {
        if (stack[s].tag === "head") {
          stack.length = s;
          break;
        }
      }
    }

    const parent = stack[stack.length - 1];
    const node: HtmlElementNode = {
      type: "element",
      tag: tagName,
      attrs,
      children: [],
      parent,
    };
    parent.children.push(node);
    i = p;

    // Raw text / RCDATA containers: consume until matching </tagName>
    if (!selfClosing && RAW_TEXT_TAGS.has(tagName)) {
      const closeRegex = new RegExp(`</${tagName}\\b[^>]*>`, "i");
      const rest = html.slice(i);
      const match = closeRegex.exec(rest);
      if (match) {
        const rawInner = rest.slice(0, match.index);
        if (rawInner) {
          node.children.push({
            type: "text",
            value:
              tagName === "title" || tagName === "textarea"
                ? decodeHtmlEntities(rawInner)
                : rawInner,
          });
        }
        i += match.index + match[0].length;
      } else if (rest) {
        node.children.push({
          type: "text",
          value: tagName === "title" || tagName === "textarea" ? decodeHtmlEntities(rest) : rest,
        });
        i = len;
      }
      continue;
    }

    if (!selfClosing && !VOID_TAGS.has(tagName)) {
      stack.push(node);
    }
  }

  const allElements: HtmlElementNode[] = [];
  const collect = (el: HtmlElementNode) => {
    for (const child of el.children) {
      if (child.type === "element") {
        allElements.push(child);
        collect(child);
      }
    }
  };
  collect(root);

  return {
    root,
    findAll(predicate) {
      return allElements.filter(predicate);
    },
    byTag(tagName) {
      const target = tagName.toLowerCase();
      return allElements.filter((el) => el.tag === target);
    },
    firstByTag(tagName) {
      const target = tagName.toLowerCase();
      return allElements.find((el) => el.tag === target) ?? null;
    },
  };
}
