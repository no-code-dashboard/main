import { _ } from "./util.js";
export class TaggedInput {
  static make(params = {}, parent) {
    const {
      type = "date",
      id,
      placeholder = "",
      name,
      options = [],
      value = "",
    } = params;

    const tags = _.toTuples(options, 2);

    // const hasTags = options.length > 0;
    // const includeDate = type === "date";

    {
      // const colors = ["--color-brand", "--color-red"];
      // const style = (i) => `style="
      // background-color: var(${colors[i]});
      // background-size: 50% 100%;
      // background-position: right top;
      // background-repeat: no-repeat"`;
      // const span = (i) => ``;
      // `<span style="width:25px;background:var(${colors[i]})></span>`;
      // const svg = `<svg><rect height="12px" width="12px" fill="currentColor"></rect></svg>`
      const select =
        options.length > 0
          ? `<select id="${id}-select">
          ${tags.map(([t, d], i) => `<option value="${t}">${t}${d ? `(${d})` : ""}</option>`).join("")}
        </select>`
          : ``;
      const date =
        type === "date" ? `<input type="date" id="${id}-date"></input>` : ``;
      const html = `
      <div class="tdi-wrapper">
        <input type="text" id="${id}" name="${name}" ${value ? `value="${value}"` : ""}>
        ${select}
        ${date}
      </div>`;

      {
        const wrapper = _.createElements(html);
        const input = _.select(`input[type="text"]`, wrapper);
        const select = _.select("select", wrapper);
        const date = _.select(`input[type="date"]`, wrapper);
        if (select) {
          select.addEventListener("mousedown", () => {
            select.selectedIndex = -1;
          });
          select.addEventListener("focus", () => {
            select.selectedIndex = -1;
          }); // keyboard users

          select.addEventListener("change", () => {
            if (!select.value) return;
            input.value = select.value;
            input.dispatchEvent(new Event("change", { bubbles: true }));
          });
        }
        date?.addEventListener("change", () => {
          input.value = date.value
            ? _.formatDate(date.value, "YYYY-MM-DD")
            : "";
          input.dispatchEvent(new Event("change", { bubbles: true }));
        });

        return wrapper;
      }
    }

    // old code

    // --- build DOM --- to do how do we return input so that other attaributes may be applied

    // const wrapper = _.createElements(`<p class="tdi-wrapper"></p>`);
    // const input = _.createElements(
    //   `<input type="text" class="tdi-input" id="${id}" name="${name}" ${value ? `value="${value}"` : ""}>`,
    // );
    // input.placeholder = placeholder
    //   ? placeholder
    //   : hasTags
    //     ? "Pick tag..."
    //     : includeDate
    //       ? "Pick date..."
    //       : "";
    // wrapper.appendChild(input);
    // const panel = _.createElements(`<div class="tdi-panel"></div>`);
    // if (hasTags) {
    //   const html = `<button type="button" aria-label="select tag" class="tiny">
    //     &#x25BC;
    //   </button>`;

    //   const tagBtn = _.createElements(html);
    //   tags.forEach((tag, i) => {
    //     if (i % 2 !== 0) return;
    //     const item = document.createElement("button");
    //     item.className = "tdi-tag-item";
    //     item.textContent = tag + (tags[i + 1] ? ` (${tags[i + 1]})` : "");
    //     item.addEventListener("click", () => {
    //       input.value = tag;
    //       input.dispatchEvent(new Event("change", { bubbles: true }));
    //       closePanel();
    //     });
    //     panel.appendChild(item);
    //   });

    //   tagBtn.addEventListener("click", (e) => {
    //     const isOpen = panel.classList.contains("tdi-open");

    //     const openPanels = _.selectAll(".tdi-open");
    //     openPanels.forEach((p) => p.classList.remove("tdi-open"));

    //     e.stopPropagation();
    //     if (isOpen) closePanel();
    //     else openPanel();
    //   });

    //   if (parent)
    //     parent.addEventListener("click", (e) => {
    //       if (!panel.contains(e.target)) closePanel();
    //     });
    //   wrapper.appendChild(tagBtn);
    //   if (includeDate) createDateButton(panel);
    //   wrapper.appendChild(panel);
    // }

    // if (!hasTags && includeDate) {
    //   createDateButton(wrapper);
    // }

    // if (!includeDate && !hasTags) {
    //   input.addEventListener("keydown", (event) => {
    //     const value = input.value.trim();
    //     const placeholder = input.placeholder;

    //     if (event.key === "ArrowRight" && value === "" && placeholder) {
    //       event.preventDefault(); // keep the arrow key from doing anything else
    //       input.value = placeholder;
    //       input.setSelectionRange(value.length - 1, value.length - 1);
    //     }
    //   });
    // }
    // return wrapper;

    // function createDateButton(wrapper) {
    //   const html = `<button type="button" aria-label="select date" class="tiny">
    //     &#x1F4C5;
    //   </button>`;
    //   const dateBtn = _.createElements(html);

    //   const hiddenDateInput = _.createElements(`<input type="date">`);
    //   hiddenDateInput.value = value;
    //   hiddenDateInput.tabIndex = -1;

    //   dateBtn.addEventListener("click", (e) => {
    //     e.stopPropagation();
    //     closePanel();
    //     let openedNatively = false;
    //     if (typeof hiddenDateInput.showPicker === "function") {
    //       try {
    //         hiddenDateInput.showPicker(); // modern browsers (Chrome, Edge)
    //         openedNatively = true;
    //       } catch (err) {
    //         // showPicker() throws in some contexts (e.g. cross-origin iframes,
    //         // no user-activation, or browsers that restrict it) — fall back below.
    //         openedNatively = false;
    //       }
    //     }
    //     if (!openedNatively) {
    //       hiddenDateInput.focus();
    //       hiddenDateInput.click(); // fallback (e.g. Firefox/Safari, sandboxed iframes)
    //     }
    //   });

    //   hiddenDateInput.addEventListener("change", () => {
    //     // if (!hiddenDateInput.value) return;
    //     // const [y, m, d] = hiddenDateInput.value.split("-");
    //     input.value = hiddenDateInput.value;
    //     // options.dateFormat === "locale"
    //     //   ? new Date(y, m - 1, d).toLocaleDateString()
    //     //   : hiddenDateInput.value; // ISO YYYY-MM-DD
    //     input.dispatchEvent(new Event("change", { bubbles: true }));
    //   });
    //   wrapper.appendChild(dateBtn);
    //   wrapper.appendChild(hiddenDateInput);
    // }

    // function openPanel() {
    //   if (panel) panel.classList.add("tdi-open");
    // }
    // function closePanel() {
    //   if (panel) panel.classList.remove("tdi-open");
    // }
  }
}
