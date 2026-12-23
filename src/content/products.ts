export const products = [
  {
    id: "foldora", name: "Foldora AI", category: "File organization", color: "blue", price: "14.99", priceNote: "One-time purchase",
    description: "Bring order to your files. Find a clearer place for everything.",
    detail: "Suggest folders and clearer filenames using filenames and available supported content. Review the plan before applying changes.",
    platform: "Windows 10/11 · separate Mac package", note: "Mac buyers: confirm package delivery and license compatibility with Foldora support before purchase.",
    url: "https://foldoraai.com/", purchaseUrl: "https://computora.gumroad.com/l/foldora", purchaseLabel: "Buy Foldora AI", docsUrl: "https://foldoraai.com/docs/install/", icon: "/assets/foldora-icon.ico", bundled: true,
  },
  {
    id: "cleanora", name: "Cleanora AI", category: "Folder cleanup", color: "teal", price: "9.99", priceNote: "One-time purchase",
    description: "A fresh start for Downloads, Desktop and crowded folders.",
    detail: "Plan file moves from filenames, extensions, dates and metadata. Preview exact destinations and conflicts before approving moves.",
    platform: "Windows 10/11", note: "Metadata-based organization; does not read document contents.",
    url: "https://cleanoraai.com/", purchaseUrl: "https://computora.gumroad.com/l/cleanora", purchaseLabel: "Buy Cleanora AI", docsUrl: "https://cleanoraai.com/docs/install/", icon: "/assets/cleanora-mark.png", bundled: true,
  },
  {
    id: "galoria", name: "Galoria AI", category: "Photo organization", color: "purple", price: "14.99", priceNote: "One-time purchase",
    description: "Make room for a photo collection you can actually navigate.",
    detail: "Organize screenshots, photos and image folders using supported local image analysis and heuristics. Review proposed physical folder moves.",
    platform: "Windows 10/11", note: "Supported image formats and review controls are explained on the product site.",
    url: "https://galoriaai.com/", purchaseUrl: "https://computora.gumroad.com/l/galoria", purchaseLabel: "Buy Galoria AI", docsUrl: "https://galoriaai.com/docs/install/", icon: "/assets/galoria-mark.png", bundled: true,
  },
  {
    id: "migratora", name: "Migratora", category: "PC migration & backup", color: "cyan", price: "29.99", priceNote: "Perpetual two-PC license",
    description: "Take the familiar parts of your PC with you to the next one.",
    detail: "Back up selected application settings, browser bookmarks and personal files. Preview restores and confirm overwrites on your next Windows PC.",
    platform: "Windows x64", note: "Selected settings and files, not a full system clone. Sold separately from the bundle.",
    url: "https://migratora.computoraai.com/", purchaseUrl: "https://migratora.computoraai.com/#pricing", purchaseLabel: "Purchase information", docsUrl: "https://migratora.computoraai.com/docs/install/", icon: "/assets/migratora-icon.png", bundled: false,
  },
  {
    id: "repairora", name: "Repairora", category: "PC diagnostics & maintenance", color: "amber", price: "39.99", priceNote: "Planned one-time price · checkout closed",
    description: "Understand your PC. Make maintenance a considered decision.",
    detail: "Inspect system health, disk usage, duplicate files and startup apps. Review supported maintenance actions and temporary-file quarantine.",
    platform: "Windows x64", note: "Purchase is currently unavailable. Sold separately from the bundle.",
    url: "https://repairora.computoraai.com/", purchaseUrl: "https://repairora.computoraai.com/#pricing", purchaseLabel: "Pricing & availability", docsUrl: "https://repairora.computoraai.com/download.html", icon: "/assets/repairora-icon.png", bundled: false,
  },
  {
    id: "recoverora", name: "Recoverora", category: "Video diagnostics & repair", color: "rose", price: "39.99", priceNote: "Planned one-time price · checkout closed",
    description: "Give damaged videos a careful, informed second look.",
    detail: "Diagnose damaged MP4 and MOV files and preview supported repair results. External FFmpeg and FFprobe are required and are not included.",
    platform: "Windows x64", note: "Results depend on surviving compatible media. Sold separately; checkout is closed.",
    url: "https://recoverora.computoraai.com/", purchaseUrl: "https://recoverora.computoraai.com/#pricing", purchaseLabel: "Pricing & availability", docsUrl: "https://recoverora.computoraai.com/#features", icon: "/assets/recoverora-icon.png", bundled: false,
  },
] as const;

export const bundledProducts = products.filter(product => product.bundled);
