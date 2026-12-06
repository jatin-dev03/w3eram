"use client";

import { Select, type SelectProps } from "antd";
import type { BaseSelectRef } from "rc-select";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

// Keep input-only ARIA off the generic wrapper while preserving Form.Item labels.
const PhoneCodeSelect = forwardRef<BaseSelectRef, SelectProps>((props, ref) => {
  const {
    "aria-required": required,
    "aria-label": label,
    ...selectProps
  } = props;
  const selectRef = useRef<BaseSelectRef>(null);
  useImperativeHandle(ref, () => selectRef.current!);
  useEffect(() => {
    const root = selectRef.current?.nativeElement;
    if (!root) return;

    const input = root.querySelector(
      'input[role="combobox"]',
    );
    if (input) {
      input.removeAttribute("unselectable");
      for (const [name, value] of [
        ["aria-required", required],
        ["aria-label", label],
      ] as const) {
        if (value === undefined) input.removeAttribute(name);
        else input.setAttribute(name, String(value));
      }
    }

    // Clean legacy non-standard attributes from dropdown elements
    const unselectableElements = root.querySelectorAll("[unselectable]");
    unselectableElements.forEach((el) => el.removeAttribute("unselectable"));
  });
  return <Select {...selectProps} ref={selectRef} />;
});
PhoneCodeSelect.displayName = "PhoneCodeSelect";
export default PhoneCodeSelect;
