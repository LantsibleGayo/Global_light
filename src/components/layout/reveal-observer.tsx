"use client";

import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const elements = new Set<Element>();
    let observer: IntersectionObserver | undefined;

    const show = (element: Element) => {
      element.classList.add("is-visible");
      observer?.unobserve(element);
      elements.delete(element);
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;

            const element = entry.target;
            window.setTimeout(() => {
              if (!element.classList.contains("is-visible")) show(element);
            }, 3000);
            show(element);
          }
        },
        { threshold: 0, rootMargin: "0px 0px -12% 0px" },
      );
    }

    const observe = (root: ParentNode) => {
      root.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
        if (elements.has(element)) return;
        elements.add(element);
        if (observer) observer.observe(element);
        else show(element);
      });
    };

    observe(document);
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) {
            if (node.matches(".reveal")) observe(node.parentNode ?? document);
            else observe(node);
          }
        }
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer?.disconnect();
      elements.clear();
    };
  }, []);
}

export function RevealObserver() {
  useReveal();
  return null;
}
