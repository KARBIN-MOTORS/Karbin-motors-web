"use client";

import { useId, useState } from "react";

export function useProductAccordion() {
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  return {
    expanded,
    panelId: `product-accordion-${id}`,
    toggle: () => setExpanded((current) => !current),
  };
}
