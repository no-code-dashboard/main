"use strict";
import { _ } from "./util.js";
import { AnnotationUi, ChartFilterUi } from "./chart_type_uis.js";
import {
  validatePlan,
  validateForecast,
  validateChartFilter,
  validateAnnotations,
  validateNoteProp,
  validate2x2Prop,
  validateRiskProp,
  validateStateChangeProp,
  validatePlanProp,
  validateTrendProp,
  validateDataDescriptionProp,
  validateDataTableProp,
} from "./validation.js";
export { plan };
const plan = {
  cannotFilter: true,
  chartOverlay: ({ config, chartType }) => {
    const columns = config.columnNames;
    return [
      {
        tag: "select",
        options: columns,
        label: "Description column",
        name: "descriptionCol",
      },
      {
        tag: "details",
        legend: "First set of dates",
        elements: [
          {
            tag: "select",
            options: columns,
            label: "Start date column",
            name: "startDateCol",
          },
          {
            tag: "select",
            options: columns,
            label: "End date column",
            name: "endDateCol",
          },
          { tag: "text", label: "Label", name: "firstLabel" },
          {
            tag: "select",
            options: ["contrast", "brand", "brand-1", "brand-2"],
            label: "Color",
            name: "color_1",
          },
        ],
      },

      {
        tag: "details",
        legend: "Second set of dates (optional)",
        elements: [
          {
            tag: "select",
            options: ["", ...columns],
            label: "Start date column",
            name: "secondStartDateCol",
          },
          {
            tag: "select",
            options: ["", ...columns],
            label: "End date column",
            name: "secondEndDateCol",
          },
          { tag: "text", label: "Label", name: "secondLabel" },
          {
            tag: "select",
            options: ["", ...columns],
            label: "RAG column",
            name: "ragCol",
          },
          { tag: "text", label: "RAG map", name: "ragMap" },
        ],
      },
      // {tag: "color", options: ["brand","--color-brand", "red", "--color-red"]},
      // {
      //   tag: "details",
      //   legend: "RAG ",
      //   elements: [
      //     {
      //       tag: "select",
      //       options: ["", ...columns],
      //       label: "RAG column",
      //       name: "ragCol",
      //     },
      //     { tag: "text", label: "RAG map", name: "ragMap" },
      //   ],
      // },
      ...ChartFilterUi.elements({ config }),
      ...AnnotationUi.elements({ config }),
    ];
  },
  validateChart: (chartProps, config) => {
    const [e1, w1, a1] = ChartFilterUi.validate(chartProps, config);
    const [e2, w2, a2] = AnnotationUi.validate(chartProps, config);
    const [e3] = validatePlanProp(chartProps, config.columnNames);
    const errors = [...e1, ...e2, ...e3];
    const warnings = [...w1, ...w2];
    const attributes = [...a1, ...a2];

    const placeholders = plan.presets(chartProps);

    for (const name in placeholders) {
      const value = placeholders[name];
      attributes.push({ name, attrs: ["placeholder", value] });
    }
    return [errors, warnings, attributes];
  },
  presets: (chartPtops, calloutProps) => {
    return { firstLabel: "Plan", secondLabel: "Actuals", chartTitle: "PLAN" };
  },
};
