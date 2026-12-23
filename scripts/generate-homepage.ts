import { homepageFaqs } from "../src/content/homepageFaqs";
import { syncHomepageFaqs } from "./sync-homepage-faqs";
import { products } from "../src/content/products";
import fs from "node:fs";

syncHomepageFaqs(homepageFaqs);

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
let html = fs.readFileSync("index.html", "utf8").replace(/\r\n?/g, "\n");
html = html.replaceAll("Computora AI - AI Desktop Software for Files, Folders, and Photos", "Computora AI | Desktop Software for Your Digital Workspace")
  .replaceAll("Computora AI builds focused AI desktop software for organizing files, cleaning folders, and managing photo collections with Foldora AI, Cleanora AI, and Galoria AI.", "Explore Computora AI desktop software for file organization, PC migration, maintenance and video repair. Compare six focused tools, pricing and the $34.99 bundle.");
html = html.replace(/(<nav aria-label="Computora AI products">\s*)<ul>[\s\S]*?<\/ul>/, (_, opening) => `${opening}<ul>\n${products.map(product => `            <li><strong>${product.name}</strong> — ${escapeHtml(product.description)} ${escapeHtml(product.detail)} ${escapeHtml(product.platform)}. $${product.price} USD. ${escapeHtml(product.priceNote)}. ${escapeHtml(product.note)} <a href="${product.url}">Official ${product.name} website</a> · <a href="${product.purchaseUrl}">${escapeHtml(product.purchaseLabel)}</a> · <a href="${product.docsUrl}">Product guide</a>.</li>`).join("\n")}\n          </ul>`);
const schemaPattern = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/;
html = html.replace(schemaPattern, (_, opening, json, closing) => {
  const schema = JSON.parse(json);
  const graph = schema["@graph"];
  const organization = graph.find((node: Record<string, unknown>) => node["@type"] === "Organization");
  organization.brand = products.map(product => ({ "@type": "Brand", name: product.name, url: product.url }));
  const list = graph.find((node: Record<string, unknown>) => node["@type"] === "ItemList");
  list.itemListElement = products.map((product, index) => ({ "@type": "ListItem", position: index + 1, item: { "@id": product.url + "#software", name: product.name, url: product.url } }));
  for (const product of products.filter(product => !product.bundled)) {
    const id = product.url + "#software";
    const entry = { "@type": "SoftwareApplication", "@id": id, name: product.name, applicationCategory: "UtilitiesApplication", operatingSystem: "Windows x64", url: product.url, description: `${product.detail} ${product.note}`, publisher: { "@id": "https://computoraai.com/#organization" }, offers: { "@type": "Offer", price: product.price, priceCurrency: "USD", availability: "https://schema.org/InStock", url: product.purchaseUrl } };
    const existing = graph.findIndex((node: Record<string, unknown>) => node["@id"] === id);
    if (existing < 0) graph.push(entry); else graph[existing] = entry;
  }
  return opening + JSON.stringify(schema).replace(/</g, "\\u003c") + closing;
});
if (html !== fs.readFileSync("index.html", "utf8")) fs.writeFileSync("index.html", html);

const familyPath = "public/software-product-family/index.html";
const family = fs.readFileSync(familyPath, "utf8");
const updatedFamily = family.replace(schemaPattern, (_, opening, json, closing) => {
  const schema = JSON.parse(json);
  const graph = schema["@graph"];
  graph.find((node: Record<string, unknown>) => node["@type"] === "ItemList").itemListElement = products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: product.url }));
  graph.find((node: Record<string, unknown>) => node["@type"] === "CollectionPage").description = family.match(/<meta name="description" content="([^"]+)"/)![1];
  graph.find((node: Record<string, unknown>) => node["@type"] === "FAQPage").mainEntity.find((entry: { name: string }) => entry.name === "Are these subscriptions?").acceptedAnswer.text = family.match(/<h3>Are these subscriptions\?<\/h3>\s*<p>([^<]*)<\/p>/)![1];
  return opening + JSON.stringify(schema).replace(/</g, "\\u003c") + closing;
});
if (updatedFamily !== family) fs.writeFileSync(familyPath, updatedFamily);
