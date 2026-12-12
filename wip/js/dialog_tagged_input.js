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
        <input type="date" id="${id}-select" aria-label="Pick a date">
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
