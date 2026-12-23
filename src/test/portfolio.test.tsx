import React from "react";
import fs from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";
import App from "../App";
import { products, bundledProducts } from "../content/products";

describe("portfolio and purchase boundaries", () => {
  it("renders all six products with real assets, prices and separate website/purchase links", () => {
    const dom = new JSDOM(renderToStaticMarkup(<App />));
    const document = dom.window.document;
    expect(document.querySelectorAll("[data-product]")).toHaveLength(6);
    for (const product of products) {
      const card = document.querySelector(`[data-product="${product.id}"]`)!;
      expect(card.textContent).toContain(product.name);
      expect(card.textContent).toContain(`$${product.price}`);
      expect(card.querySelector(`a[href="${product.url}"]`)).not.toBeNull();
      expect(card.querySelector(`a[href="${product.purchaseUrl}"]`)).not.toBeNull();
      expect(fs.existsSync(`public${product.icon}`)).toBe(true);
    }
    expect(document.querySelectorAll("h1")).toHaveLength(1);
    expect(document.querySelector('.skip-link')?.getAttribute('href')).toBe('#main');
    expect(document.querySelector('[aria-controls="main-navigation"]')).not.toBeNull();
    dom.window.close();
  });

  it("keeps the original bundle and routes Repairora and Recoverora purchases exclusively to Gumroad", () => {
    expect(bundledProducts.map(product => product.id)).toEqual(["foldora", "cleanora", "galoria"]);
    const dom = new JSDOM(renderToStaticMarkup(<App />));
    const document = dom.window.document;
    const bundle = document.querySelector("#bundle")!;
    expect(bundle.textContent).toContain("$34.99");
    expect(bundle.querySelectorAll('.bundle-products > div')).toHaveLength(3);
    expect(bundle.querySelector('a[href="https://computora.gumroad.com/l/computoraai"]')).not.toBeNull();
    expect(bundle.querySelector('a[href="https://www.paypal.com/ncp/payment/2Z26KQBUTMAC4"]')).not.toBeNull();
    for (const id of ["repairora", "recoverora"]) {
      const card = document.querySelector(`#${id}`)!;
      expect(card.textContent).toContain("$39.99");
      expect(card.textContent).toContain("manually by email");
      expect(card.textContent).not.toMatch(/checkout closed|planned/i);
      expect(card.querySelectorAll("button,[data-paddle-buy]")).toHaveLength(0);
      expect(card.querySelector(`a[href="https://computora.gumroad.com/l/${id}"]`)).not.toBeNull();
    }
    const runtime = fs.readFileSync("src/paddleCheckout.ts", "utf8");
    expect(runtime).toContain("VITE_PADDLE_LIVE_PRICE_BUNDLE");
    expect(runtime).not.toMatch(/PRICE_REPAIRORA|repairora\.computoraai\.com/);
    expect(document.querySelector('#faq')?.textContent).toContain("available on Gumroad for $39.99");
    expect(document.querySelector('#faq')?.textContent).toContain("Paddle checkout remains disabled");
    dom.window.close();
  });

  it("publishes six crawlable products and preserves verification metadata", () => {
    const dom = new JSDOM(fs.readFileSync("index.html", "utf8"));
    const document = dom.window.document;
    const graph = JSON.parse(document.querySelector('script[type="application/ld+json"]')!.textContent!)["@graph"];
    expect(graph.find((node: Record<string, unknown>) => node["@type"] === "ItemList").itemListElement).toHaveLength(6);
    expect(document.querySelector('meta[name="business-profile-verification"]')?.getAttribute("content")).toBe("y3toApkduWmkYvt3-vMuZ9_FoVcBOhIdtramS3LaKGg");
    for (const product of products) expect(document.querySelector(`nav[aria-label="Computora AI products"] a[href="${product.url}"]`)).not.toBeNull();
    const repairora = graph.find((node: Record<string, unknown>) => node.name === "Repairora");
    expect(repairora.offers).toMatchObject({ price: "39.99", priceCurrency: "USD", availability: "https://schema.org/InStock", url: "https://computora.gumroad.com/l/repairora" });
    const family = new JSDOM(fs.readFileSync("public/software-product-family/index.html", "utf8"));
    const familyGraph = JSON.parse(family.window.document.querySelector('script[type="application/ld+json"]')!.textContent!)["@graph"];
    expect(familyGraph.find((node: Record<string, unknown>) => node["@type"] === "ItemList").itemListElement).toHaveLength(6);
    expect(familyGraph.find((node: Record<string, unknown>) => node["@type"] === "FAQPage").mainEntity.find((entry: { name: string }) => entry.name === "Are these subscriptions?").acceptedAnswer.text).toContain("manual license delivery");
    expect(family.window.document.body.textContent).not.toMatch(/checkout (is )?closed|planned one-time/i);
    for (const id of ["repairora", "recoverora"]) expect(family.window.document.querySelector(`a[href="https://computora.gumroad.com/l/${id}"]`)).not.toBeNull();
    family.window.close();
    dom.window.close();
  });
});
