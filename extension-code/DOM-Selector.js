// Name: DOM Selector
// ID: SPdomSelect
// Description: Read Elements and Create Events from the Website
// By: SharkPool
// License: MIT

// Version V.1.2.02

(function(Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) throw new Error("DOM Selector must run unsandboxed");

  const menuIconURI =
"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3Mi44NTgiIGhlaWdodD0iNzIuODU4IiB2aWV3Qm94PSIwIDAgNzIuODU4IDcyLjg1OCI+PHBhdGggZD0iTTAgMzYuNDNDMCAxNi4zMSAxNi4zMSAwIDM2LjQzIDBzMzYuNDMgMTYuMzEgMzYuNDMgMzYuNDMtMTYuMzEgMzYuNDMtMzYuNDMgMzYuNDNTMCA1Ni41NSAwIDM2LjQzIiBmaWxsPSIjMGQ1OTAwIi8+PHBhdGggZD0iTTQuMTUgMzYuNDNjMC0xNy44MjggMTQuNDUyLTMyLjI4IDMyLjI4LTMyLjI4czMyLjI4IDE0LjQ1MiAzMi4yOCAzMi4yOC0xNC40NTIgMzIuMjgtMzIuMjggMzIuMjhTNC4xNSA1NC4yNTggNC4xNSAzNi40MyIgZmlsbD0iIzE0ODUwMCIvPjxwYXRoIGQ9Ik0yMi42MDYgNTMuODE0YTYuODcgNi44NyAwIDAgMS02Ljg2OC02Ljg2OHYtMjQuMzlhNi44NyA2Ljg3IDAgMCAxIDYuODY4LTYuODY4aDI0LjM5YTYuODcgNi44NyAwIDAgMSA2Ljg2OCA2Ljg2OHYyNC4zOWE2Ljg3IDYuODcgMCAwIDEtNi44NjggNi44Njh6IiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTE0LjU5MSAyNC4zNGg0MC4xNjZtLTkuNzI4LS40N1YxMi4yNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTQ4NTAwIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Im00OC42NTggNTMuMTc3IDQuMTU4IDQuMTU5Yy41NDcuNTQ3IDEuODQ5LjcgMi41MzQuMDE2bDIuMDExLTIuMDEyYy40ODItLjQ4MS40NDMtMS44NTgtLjA5NC0yLjM5NWwtNC4xODktNC4xODkgMi4yMTMtMi4yMTJjLjQ1OS0uNDYuNzExLTEuMzQtLjA3NS0xLjU3OC0yLjg5LS44NzItOS44Ny0yLjk3OC0xMS45MjctMy42LTEuMTA5LS4zMzQtMS45ODUuNjg4LTEuNjU4IDEuODlsMy4xODIgMTEuNjljLjI2Ljk1MiAxLjA5Mi45MDQgMS41MjcuNDgxeiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTQ4NTAwIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Im00OC42NTggNTMuMTc3IDQuMTU4IDQuMTU5Yy41NDcuNTQ3IDEuODQ5LjcgMi41MzQuMDE2bDIuMDExLTIuMDEyYy40ODItLjQ4MS40NDMtMS44NTgtLjA5NC0yLjM5NWwtNC4xODktNC4xODkgMi4yMTMtMi4yMTJjLjQ1OS0uNDYuNzExLTEuMzQtLjA3NS0xLjU3OC0yLjg5LS44NzItOS44Ny0yLjk3OC0xMS45MjctMy42LTEuMTA5LS4zMzQtMS45ODUuNjg4LTEuNjU4IDEuODlsMy4xODIgMTEuNjljLjI2Ljk1MiAxLjA5Mi45MDQgMS41MjcuNDgxeiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg==";

  const Cast = Scratch.Cast;
  const vm = Scratch.vm;
  const runtime = vm.runtime;
  const DomPurify = vm.renderer.exports.SVGRenderer.DOMPurify;

  const PROTECTED_SELECTOR = '.ReactModalPortal, [role="dialog"], [role="alertdialog"], [aria-modal="true"], dialog';
  const BLOCKED_ATTRS = new Set(["srcset", "imagesrcset", "ping", "srcdoc"]);
  const URL_ATTRS = new Set([
    "src", "href", "xlink:href", "action", "formaction", "data", "poster", "background",
    "cite", "longdesc", "usemap", "lowsrc", "dynsrc", "manifest", "icon", "codebase", "archive", "profile"
  ]);
  const READABLE_CONTAINERS = new Set(["style", "dataset", "classList"]);
  const SAFE_SEGMENT = /^[A-Za-z][A-Za-z0-9]*$/;
  const READABLE_PROPS = new Set([
    "id", "className", "tagName", "nodeName", "localName", "nodeType",
    "title", "lang", "dir", "hidden", "draggable", "tabIndex", "accessKey",
    "contentEditable", "isContentEditable",
    "value", "checked", "disabled", "readOnly", "required", "selected", "selectedIndex",
    "indeterminate", "name", "type", "placeholder", "min", "max", "step",
    "maxLength", "minLength", "size", "alt", "src", "href",
    "selectionStart", "selectionEnd",
    "textContent", "innerText", "innerHTML", "outerHTML", "childElementCount",
    "scrollTop", "scrollLeft", "scrollWidth", "scrollHeight",
    "clientTop", "clientLeft", "clientWidth", "clientHeight",
    "offsetTop", "offsetLeft", "offsetWidth", "offsetHeight",
    "naturalWidth", "naturalHeight", "videoWidth", "videoHeight",
    "currentTime", "duration", "paused", "volume", "muted"
  ]);

  let listeners = Object.create(null)
  let references = Object.create(null);

  const xmlEscape = function (unsafe) {
    return Cast.toString(unsafe).replace(/[<>&'"]/g, c => {
      switch (c) {
        case "<": return "&lt;";
        case ">": return "&gt;";
        case "&": return "&amp;";
        case "'": return "&apos;";
        case "\"": return "&quot;";
      }
    });
  };

  const extractCssURLs = (css) => {
    if (/\\|@import|image(?:-set)?\(|\bsrc\(/i.test(css)) return null;

    const urls = [];
    const re = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s][^)]*?))\s*\)/gi;
    let match;
    while ((match = re.exec(css))) urls.push(match[1] ?? match[2] ?? match[3]);

    if (urls.length !== (css.match(/url\(/gi) || []).length) return null;
    return urls.filter((u) => u.trim() !== "");
  }

  const isAllowedToLoad = async (urls) => {
    for (const raw of urls) {
      let parsed;
      try {
        parsed = new URL(Cast.toString(raw).trim(), document.baseURI);
      } catch {
        return false;
      }

      if (parsed.protocol === "data:" || parsed.protocol === "blob:") continue;
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
      if (!(await Scratch.canFetch(parsed.href))) return false;
    }

    return true;
  }

  const isProtected = (node) => {
    const el = node instanceof Element ? node : node?.parentElement;
    return !!el && !!el.closest(PROTECTED_SELECTOR);
  };

  class SPdomSelect {
    getInfo() {
      return {
        id: "SPdomSelect",
        name: "DOM Selector",
        color1: "#148500",
        menuIconURI,
        blocks: [
          { blockType: Scratch.BlockType.LABEL, text: "Query Selector" },
          {
            opcode: "selectOne",
            blockType: Scratch.BlockType.REPORTER,
            text: "query select [CLASS]",
            arguments: {
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          {
            opcode: "selectAll",
            blockType: Scratch.BlockType.REPORTER,
            text: "query select all [CLASS]",
            arguments: {
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          {
            opcode: "selectClosest",
            blockType: Scratch.BlockType.REPORTER,
            text: "query select closest element from [CLASS1] to [CLASS2]",
            arguments: {
              CLASS1: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` },
              CLASS2: { type: Scratch.ArgumentType.STRING, defaultValue: "div" }
            }
          },
          "---",
          {
            opcode: "typeElement",
            blockType: Scratch.BlockType.REPORTER,
            text: "[TYPE] element # [NUM] of [CLASS]",
            arguments: {
              TYPE: { type: Scratch.ArgumentType.STRING, menu: "ELEMENT" },
              NUM: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          {
            opcode: "addID",
            blockType: Scratch.BlockType.COMMAND,
            text: "attach ID [ID] to [TYPE] element # [NUM] of [CLASS]",
            arguments: {
              ID: { type: Scratch.ArgumentType.STRING, defaultValue: "custom-id" },
              TYPE: { type: Scratch.ArgumentType.STRING, menu: "ELEMENT" },
              NUM: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          { blockType: Scratch.BlockType.LABEL, text: "Element Properties" },
          {
            opcode: "setHTML",
            blockType: Scratch.BlockType.COMMAND,
            text: "set [PATH] in [CLASS] to [VALUE]",
            arguments: {
              PATH: { type: Scratch.ArgumentType.STRING, defaultValue: "style.borderRadius" },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` },
              VALUE: { type: Scratch.ArgumentType.STRING, defaultValue: "15px" }
            }
          },
          {
            opcode: "getFromHTML",
            blockType: Scratch.BlockType.REPORTER,
            text: "get [PATH] from [CLASS]",
            arguments: {
              PATH: { type: Scratch.ArgumentType.STRING, defaultValue: "style.path" },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          "---",
          {
            opcode: "setElementAtt",
            blockType: Scratch.BlockType.COMMAND,
            text: "set attribute [ATT] in [CLASS] to [VALUE]",
            arguments: {
              ATT: { type: Scratch.ArgumentType.STRING, defaultValue: "draggable" },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` },
              VALUE: { type: Scratch.ArgumentType.STRING, defaultValue: "false" }
            }
          },
          {
            opcode: "removeElementAtt",
            blockType: Scratch.BlockType.COMMAND,
            text: "remove attribute [ATT] in [CLASS]",
            arguments: {
              ATT: { type: Scratch.ArgumentType.STRING, defaultValue: "draggable" },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          {
            opcode: "getElementAtt",
            blockType: Scratch.BlockType.REPORTER,
            text: "get attribute [ATT] from [CLASS]",
            arguments: {
              ATT: { type: Scratch.ArgumentType.STRING, defaultValue: "draggable" },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          {
            opcode: "elementHasAtt",
            blockType: Scratch.BlockType.BOOLEAN,
            text: "[CLASS] has attribute [ATT] ?",
            arguments: {
              ATT: { type: Scratch.ArgumentType.STRING, defaultValue: "draggable" },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          "---",
          {
            opcode: "getBounds",
            blockType: Scratch.BlockType.REPORTER,
            text: "get bounding box of [CLASS]",
            arguments: {
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` }
            }
          },
          { blockType: Scratch.BlockType.LABEL, text: "Listeners" },
          {
            opcode: "attachListener",
            blockType: Scratch.BlockType.COMMAND,
            text: "attach [TYPE] listener to [CLASS] named [NAME]",
            arguments: {
              TYPE: { type: Scratch.ArgumentType.STRING, menu: "LISTEN_TYPES" },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` },
              NAME: { type: Scratch.ArgumentType.STRING, defaultValue: "my-listener1" }
            }
          },
          {
            opcode: "removeListener",
            blockType: Scratch.BlockType.COMMAND,
            text: "remove listener [LISTNR]",
            arguments: {
              LISTNR: { type: Scratch.ArgumentType.STRING, menu: "CUST_LISTEN" }
            }
          },
          {
            opcode: "activeListeners",
            blockType: Scratch.BlockType.REPORTER,
            text: "active listeners"
          },
          {
            opcode: "whenListener",
            blockType: Scratch.BlockType.EVENT,
            isEdgeActivated: false,
            text: "when [LISTNR] activates",
            arguments: {
              LISTNR: { type: Scratch.ArgumentType.STRING, menu: "CUST_LISTEN" }
            }
          },
          {
            opcode: "emitListener",
            blockType: Scratch.BlockType.COMMAND,
            text: "call [TYPE] listener in [CLASS] with data [DATA]",
            arguments: {
              TYPE: { type: Scratch.ArgumentType.STRING, menu: "LISTEN_TYPES" },
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` },
              DATA: { type: Scratch.ArgumentType.STRING, defaultValue: "100" }
            }
          },
          { blockType: Scratch.BlockType.LABEL, text: "References" },
          {
            func: "referencesTutorial",
            blockType: Scratch.BlockType.BUTTON,
            text: "How to Use"
          },
          {
            opcode: "createReference",
            blockType: Scratch.BlockType.COMMAND,
            text: "reference element [CLASS] with name [NAME]",
            arguments: {
              CLASS: { type: Scratch.ArgumentType.STRING, defaultValue: `[class^="..."]` },
              NAME: { type: Scratch.ArgumentType.STRING, defaultValue: "my-element1" }
            }
          },
          {
            opcode: "deleteReference",
            blockType: Scratch.BlockType.COMMAND,
            text: "delete reference element named [NAME]",
            arguments: {
              NAME: { type: Scratch.ArgumentType.STRING, defaultValue: "my-element1" }
            }
          },
          "---",
          {
            opcode: "allReferenceNames",
            blockType: Scratch.BlockType.REPORTER,
            text: "all reference names"
          },
          {
            opcode: "getReference",
            blockType: Scratch.BlockType.REPORTER,
            text: "get reference named [NAME]",
            arguments: {
              NAME: { type: Scratch.ArgumentType.STRING, defaultValue: "my-element1" }
            }
          }
        ],
        menus: {
          CUST_LISTEN: { acceptReporters: false, items: "getListeners" },
          ELEMENT: { acceptReporters: false, items: ["parent", "child"] },
          LISTEN_TYPES: {
            acceptReporters: false,
            items: [
              { text: "click", value: "click" },
              { text: "double click", value: "dblclick" },
              { text: "mouse over", value: "mouseover" },
              { text: "mouse out", value: "mouseout" },
              { text: "mouse down", value: "mousedown" },
              { text: "mouse up", value: "mouseup" },
              { text: "scroll", value: "scroll" },
              { text: "input", value: "input" },
              { text: "change", value: "change" },
              { text: "focus", value: "focusin" }, // purposely used instead of "focus"
              { text: "unfocus", value: "focusout" }, // purposely used instead of "blur"
            ]
          }
        },
      };
    }

    // Helper Funcs
    getListeners() {
      const items = Object.keys(listeners);
      return items.length > 0 ? items : ["my-listener1"];
    }

    querySelect(query, checkAll, optCouldBeReference) {
      if (optCouldBeReference && query instanceof Node) {
        return isProtected(query) ? null : query;
      }

      try {
        if (checkAll) return Array.from(document.querySelectorAll(query)).filter((el) => !isProtected(el));

        const first = document.querySelector(query);
        if (!first || !isProtected(first)) return first;

        for (const el of document.querySelectorAll(query)) {
          if (!isProtected(el)) return el;
        }

        return null;
      } catch {
        return checkAll ? [] : null;
      }
    }

    getPrevBlock(util) {
      const contain = util.thread.blockContainer;
      const block = contain.getBlock(util.thread.isCompiled ? util.thread.peekStack() : util.thread.peekStackFrame().op?.id);
      return contain.getBlock(block?.parent);
    }

    referencesTutorial() {
      alert([
        "Reference Elements Tutorial",
        "These Blocks allow you to store the path to a query selected element",
        "This comes in handy if you want efficiency, not having to query select the same element multiple times.",
        "The 'get reference element' Block is compatible with other blocks in this extension!",
        "Just input the Block into where you'd type the elements query."
      ].join("\n"));
    }

    // Block Funcs
    selectOne(args) {
      const element = this.querySelect(args.CLASS);
      return element ? element.outerHTML : "";
    }

    selectAll(args) {
      const elements = this.querySelect(args.CLASS, true);
      let newArray = [];
      if (elements.length > 0) {
        for (let element of elements) newArray.push(element.outerHTML);
        return JSON.stringify(newArray);
      }

      return "[]";
    }

    selectClosest(args) {
      const element = this.querySelect(args.CLASS1, false, true);
      if (!element) return "";

      const closestElement = element.closest(args.CLASS2);
      return closestElement ? closestElement.outerHTML : "";
    }

    typeElement(args) {
      const element = this.querySelect(args.CLASS, false, true);
      if (element) {
        const num = Cast.toNumber(args.NUM);
        if (args.TYPE === "parent") {
          let thisElement = element;
          for (let i = 0; i < num + 1; i++) {
            thisElement = thisElement.parentNode;
            if (!thisElement) break;
          }

          return thisElement ? thisElement.outerHTML : "";
        } else {
          const child = element.childNodes[num - 1];
          return child ? child.outerHTML : "";
        }
      }

      return "";
    }

    addID(args) {
      const element = this.querySelect(args.CLASS, false, true);
      if (element) {
        const ID = xmlEscape(args.ID);
        const num = Cast.toNumber(args.NUM);
        // As a little secret feature, child/parent 0 is just the base element
        if (num < 1) {
          element.id = ID;
          return;
        }

        let thisElement = element;
        if (args.TYPE === "parent") {
          for (let i = 0; i < num + 1; i++) {
            thisElement = thisElement.parentNode;
            if (!thisElement) break;
          }
        } else {
          thisElement = element.childNodes[num - 1]
        }

        if (thisElement) thisElement.id = ID;
      }
    }

    setHTML(args) {
      let path = Cast.toString(args.PATH);
      if (path.startsWith(".")) path = path.substring(1);

      const isStyle = /^style\.[A-Za-z]+$/.test(path);
      if (!isStyle && path !== "textContent") {
        console.warn("This path isnt allowed");
        return;
      }

      const value = Cast.toString(args.VALUE);
      const element = this.querySelect(args.CLASS, false, true);
      if (!element) return;

      const apply = () => {
        try {
          if (!isStyle) element.textContent = value;
          else {
            const prop = path.slice(6);
            if (typeof element.style[prop] === "string") element.style[prop] = value;
          }
        } catch {}
      };

      if (!isStyle) return apply();
      const urls = extractCssURLs(value);
      if (urls === null) {
        console.warn("This style value isnt allowed");
        return;
      }

      if (urls.length === 0) apply();
      else isAllowedToLoad(urls).then((allowed) => {
        if (allowed) apply();
      });
    }

    getFromHTML(args) {
      let path = Cast.toString(args.PATH).trim();
      if (path.startsWith(".")) path = path.substring(1);

      const parts = path.split(".");
      if (parts.length > 2) return "";

      const [first, second] = parts;
      if (second === undefined) {
        if (!READABLE_PROPS.has(first) && !READABLE_CONTAINERS.has(first)) return "";
      } else if (!READABLE_CONTAINERS.has(first) || !SAFE_SEGMENT.test(second)) {
        return "";
      }

      const element = this.querySelect(args.CLASS, false, true);
      if (!element) return "";

      try {
        const value = second === undefined ? element[first] : element[first][second];
        if (value === undefined || value === null) return "";
        if (typeof value === "object") {
          return second === undefined && READABLE_CONTAINERS.has(first) ? JSON.stringify(value) : "";
        }

        if (typeof value === "function" || typeof value === "symbol") return "";
        return Cast.toString(value);
      } catch {
        return "";
      }
    }

    setElementAtt(args) {
      const element = this.querySelect(args.CLASS, false, true);
      if (!element) return;

      const attribute = Cast.toString(args.ATT).replace(/\s+/g, "").toLowerCase();
      const value = Cast.toString(args.VALUE);
      if (!attribute || BLOCKED_ATTRS.has(attribute)) return;
      if (!DomPurify.isValidAttribute(element.tagName, attribute, value)) return;

      let urls = [];
      if (attribute === "style") urls = extractCssURLs(value);
      else if (URL_ATTRS.has(attribute)) urls = [value];

      if (urls === null) {
        console.warn("This style value isnt allowed");
        return;
      }

      if (urls.length === 0) element.setAttribute(attribute, value);
      else isAllowedToLoad(urls).then((allowed) => {
        if (allowed) element.setAttribute(attribute, value);
      });
    }

    removeElementAtt(args) {
      const element = this.querySelect(args.CLASS, false, true);
      if (element) element.removeAttribute(Cast.toString(args.ATT));
    }

    getElementAtt(args) {
      const element = this.querySelect(args.CLASS, false, true);
      return element ? element.getAttribute(Cast.toString(args.ATT)) : "";
    }

    elementHasAtt(args) {
      const element = this.querySelect(args.CLASS, false, true);
      return element ? element.hasAttribute(Cast.toString(args.ATT)) : false;
    }

    getBounds(args) {
      const element = this.querySelect(args.CLASS, false, true);
      return element ? JSON.stringify(element.getBoundingClientRect()) : "{}";
    }

    attachListener(args) {
      const element = this.querySelect(args.CLASS, false, true);
      const name = xmlEscape(args.NAME);
      const type = Cast.toString(args.TYPE);
      if (!name || !element) return;

      const existing = listeners[name];
      if (existing) existing.element.removeEventListener(existing.type, existing.func);

      const func = () => {
        runtime.startHats("SPdomSelect_whenListener", { LISTNR: name });
      };

      element.addEventListener(type, func);
      listeners[name] = { element, type, func };
      vm.extensionManager.refreshBlocks("SPdomSelect");
    }

    removeListener(args) {
      const name = xmlEscape(args.LISTNR);
      const entry = listeners[name];
      if (!entry) return;

      entry.element.removeEventListener(entry.type, entry.func);
      delete listeners[name];
      vm.extensionManager.refreshBlocks("SPdomSelect");
    }

    activeListeners() {
      return JSON.stringify(Object.keys(listeners))
    }

    emitListener(args) {
      const element = this.querySelect(args.CLASS, false, true);
      const type = Cast.toString(args.TYPE);
      if (element) {
        switch (type) {
          case "click":
          case "dblclick":
          case "mouseover":
          case "mouseout":
          case "mousedown":
          case "mouseup":
          case "focus":
          case "unfocus":
            element.dispatchEvent(new Event(type, { bubbles: true }));
            break;
          case "input":
          case "change":
            element.value = args.DATA;
            element.checked = args.DATA;
            element.dispatchEvent(new Event("change", { bubbles: true }));
            break;
          case "scroll":
            element.scrollTop = Cast.toNumber(args.DATA);
            element.dispatchEvent(new Event("scroll", { bubbles: true }));
            break;
        }
      }
    }

    createReference(args) {
      const element = this.querySelect(args.CLASS);
      if (!element) return;

      const name = Cast.toString(args.NAME);
      references[name] = element;
    }

    deleteReference(args) {
      delete references[Cast.toString(args.NAME)];
    }

    allReferenceNames() {
      return JSON.stringify(Object.keys(references));
    }

    getReference(args, util) {
      const name = Cast.toString(args.NAME);
      const element = references[name];
      if (!element) return "";

      const isInExtBlock = this.getPrevBlock(util)?.opcode.startsWith("SPdomSelect_");
      return isInExtBlock ? element : element.outerHTML;
    }
  }

  Scratch.extensions.register(new SPdomSelect());
})(Scratch);
