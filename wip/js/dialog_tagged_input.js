import { _ } from "./util.js";
export class TaggedInputx {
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

    // const colors = ["--color-brand", "--color-red"];
    // const style = (i) => `style="
    // background-color: var(${colors[i]});
    // background-size: 50% 100%;
    // background-position: right top;
    // background-repeat: no-repeat"`;
    // const span = (i) => ``;
    // `<span style="width:25px;background:var(${colors[i]})></span>`;
    // const svg = `<svg><rect height="12px" width="12px" fill="currentColor"></rect></svg>`

    const optionsHtml = tags
      .map(
        ([t, d], i) => `<option value="${t}">${t}${d ? `:${d}` : ""}</option>`,
      )
      .join("");

    const selectHtml = `<select id="${id}-select" aria-label="Select tag">
        ${optionsHtml}
      </select>`;

    const dateHtml = `
      <span>
        <button aria-label="Choose date">📅</button>
        <input type="date" id="${id}-date" tabindex="-1" aria-hidden="true"></input>
      </span>`;

    const html = `
      <div class="tdi-wrapper">
        <input type="text" id="${id}" name="${name}" value="${value}" placeholder="${placeholder}">
        ${options.length > 0 ? selectHtml : ""}
        ${type === "date" ? dateHtml : ""}
      </div>`;

    const wrapper = _.createElements(html);
    const input = _.select(`input[type="text"]`, wrapper);
    const select = _.select("select", wrapper);
    const button = _.select(`button`, wrapper);
    const date = _.select(`input[type="date"]`, wrapper);

    if (select) {
      const getSelected = (select) => {
        if (!select) return [];
        const selected = select.options[select.selectedIndex]?.text;
        if (!selected) return [];
        return selected.split(":");
      };

      const setDropdown = (select) => {
        const [label] = getSelected(select);
        if (input.value !== label) select.selectedIndex = -1;
      };

      select.addEventListener("mousedown", () => setDropdown(select));
      // keyboard users
      select.addEventListener("focus", () => setDropdown(select));

      select.addEventListener("change", () => {
        if (!select.value) return;
        input.value = select.value;
        if (date) {
          const [label, datePart] = getSelected(select);
          if (_.isValidDate(datePart)) date.value = datePart;
        }
        input.dispatchEvent(new Event("change", { bubbles: true }));
      });
    }
    if (date) {
      // button.addEventListener("click", () => {
      //   date.showPicker();
      // });

      // date.click();
      // date.dispatchEvent(new Event("click"))//, { bubbles: true }));

      button.addEventListener("click", (e) => {
        // e.stopPropagation();
        let openedNatively = false;
        if (typeof date.showPicker === "function") {
          try {
            date.showPicker(); // modern browsers (Chrome, Edge)
            openedNatively = true;
          } catch (err) {
            console.log(err);
            // showPicker() throws in some contexts (e.g. cross-origin iframes,
            // no user-activation, or browsers that restrict it) — fall back below.
            openedNatively = false;
          }
        }
        if (!openedNatively) {
          date.focus();
          date.click(); // fallback (e.g. Firefox/Safari, sandboxed iframes)
        }
      });

      date.addEventListener("change", () => {
        input.value = date.value ? _.formatDate(date.value, "YYYY-MM-DD") : "";
        input.dispatchEvent(new Event("change", { bubbles: true }));
      });
    }
    return wrapper;
  }
}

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

    const optionsHtml = tags
      .map(
        ([t, d], i) => `<option value="${t}">${t}${d ? `:${d}` : ""}</option>`,
      )
      .join("");

    const selectHtml = `<select id="${id}-select" aria-label="Select tag">
        ${optionsHtml}
      </select>`;

    const dateHtml = `
      <div class="date-wrapper">
        <span class="date-button" aria-hidden="true">📅</span>
        <input type="date" id="date" aria-label="Pick a date">
      </div>`;

    const html = `
      <div class="tdi-wrapper">
        <input type="text" id="${id}" name="${name}" value="${value}" placeholder="${placeholder}">
        ${options.length > 0 ? selectHtml : ""}
        ${type === "date" ? dateHtml : ""}
      </div>`;

    const wrapper = _.createElements(html);
    const input = _.select(`input[type="text"]`, wrapper);
    const select = _.select("select", wrapper);
    const button = _.select(`button`, wrapper);
    const date = _.select(`input[type="date"]`, wrapper);

    if (select) {
      const getSelected = (select) => {
        if (!select) return [];
        const selected = select.options[select.selectedIndex]?.text;
        if (!selected) return [];
        return selected.split(":");
      };

      const setDropdown = (select) => {
        const [label] = getSelected(select);
        if (input.value !== label) select.selectedIndex = -1;
      };

      select.addEventListener("mousedown", () => setDropdown(select));
      // keyboard users
      select.addEventListener("focus", () => setDropdown(select));

      select.addEventListener("change", () => {
        if (!select.value) return;
        input.value = select.value;
        if (date) {
          const [label, datePart] = getSelected(select);
          if (_.isValidDate(datePart)) date.value = datePart;
        }
        input.dispatchEvent(new Event("change", { bubbles: true }));
      });
    }
    if (date) {
      date.addEventListener("click", () => {
        // Desktop browsers don't always open the picker on a plain click.
        // On iOS this does nothing, and the tap itself opens the picker.
        try {
          date.showPicker?.();
        } catch (err) {
          console.log(err);
        }
      });
      
      date.addEventListener("change", () => {
        input.value = date.value ? _.formatDate(date.value, "YYYY-MM-DD") : "";
        input.dispatchEvent(new Event("change", { bubbles: true }));
      });
    }
    return wrapper;
  }
}
