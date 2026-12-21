"use client";

import { useEffect } from "react";

export default function ProductViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const storageKey = `favosa-product-view:${slug}`;

    try {
      if (window.sessionStorage.getItem(storageKey)) return;
    } catch (error) {
      console.error("Could not check the product view session:", error);
    }

    void fetch("/api/product-views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
      keepalive: true,
    })
      .then(async (response) => {
        if (!response.ok) {
          const message = `Could not record product view (${response.status}): ${await response.text()}`;
          if (response.status === 503) {
            console.warn(message);
          } else {
            console.error(message);
          }
          return;
        }

        try {
          window.sessionStorage.setItem(storageKey, "1");
        } catch (error) {
          console.error("Could not save the product view session:", error);
        }
      })
      .catch((error: unknown) => {
        console.error("Could not record product view:", error);
      });
  }, [slug]);

  return null;
}
