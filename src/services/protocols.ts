import type { AssetType } from "../types/yields.ts";

/**
 * Protocol URL mappings
 * Maps DefiLlama project names to their Telegram Mini Apps or websites
 */
export const PROTOCOL_URLS: Record<string, string> = {
  // Liquid Staking
  "tonstakers": "https://tonstakers.com/",
  "bemo": "https://bemo.fi/",
  "bemo_v2": "https://bemo.fi/",
  "hipo": "https://hipo.finance/",
  "kton": "https://kton.io/",
  "stakee": "https://t.me/StakeeBot/app",
  // Native staking pools and wsTON (the staking page links to both)
  "ton-whales": "https://tonwhales.com/staking",
  // Telegram's own staking lives in the app's "Money" wallet. No link opens
  // the staking screen itself; this one, the wallet's own link in TON's
  // wallet list, opens Money's home screen, where the Gram Staking card is
  // (Desktop 7.5+, Android 13.4.1+, iOS about 13.4+; checked 2026-12-11).
  // Apps without Money treat it as an ordinary t.me link.
  "telegram": "https://t.me/sendgrams",
  "telegram_staking": "https://t.me/sendgrams",
  "torch_finance": "https://torchfinance.org/",
  
  // Lending Protocols (TMAs)
  "evaa": "https://t.me/EvaaAppBot",
  "evaa-protocol": "https://t.me/EvaaAppBot",
  "morpho": "https://t.me/MorphoOrgBot",
  "euler": "https://t.me/EulerFinanceBot",
  "affluent": "https://t.me/AffluentAppBot",
  
  // Yield Protocols
  "fiva": "https://t.me/fiva_yield_bot",
  "gtc": "https://t.me/GiftToCreditBot/app?startapp=ref_NcB5ZyHKtq",
  "gift_to_credit": "https://t.me/GiftToCreditBot/app?startapp=ref_NcB5ZyHKtq",
  "daolama": "https://daolama.co/",
  "dao_lama_vault": "https://daolama.co/",
  "yieldfi": "https://t.me/yieldfi_bot",
  "yield-fi": "https://t.me/yieldfi_bot",
  "yield.fi": "https://t.me/yieldfi_bot",
  "ethena": "https://app.ethena.fi/earn/ton",
  
  // DEXs
  "ston-fi": "https://app.ston.fi/pools",
  "ston.fi": "https://app.ston.fi/pools",
  "stonfi": "https://app.ston.fi/pools",
  "stonfi_v2": "https://app.ston.fi/pools",
  "dedust": "https://dedust.io/pools",
  "tonco": "https://tonco.io/",
  "tonco_v2": "https://tonco.io/",
  "curve": "https://t.me/CurveAppBot",
  "curve-dex": "https://t.me/CurveAppBot",
  "swap-coffee": "https://swap.coffee/earn",
  "swap.coffee": "https://swap.coffee/earn",
  "swapcoffee": "https://swap.coffee/earn",
  "coffee": "https://swap.coffee/earn",
  "moon": "https://moon.ton.org/",
  "bidask": "https://bidask.io/",
  
  // TAC DEXs
  "carbon": "https://t.me/CarbonDefiAppBot",
  "carbon-defi": "https://t.me/CarbonDefiAppBot",
  "carbondefi": "https://t.me/CarbonDefiAppBot",
  "bancor": "https://t.me/CarbonDefiAppBot",
  "snap": "https://www.snap.club/",
  "snap-dex": "https://www.snap.club/",
  "snapdex": "https://www.snap.club/",
  
  // Perpetuals/Trading
  "storm-trade": "https://t.me/StormTradeBot",
};

/**
 * Default URL - empty string means we skip showing DefiLlama links
 * Protocols without proper URLs won't have clickable links
 */
const DEFAULT_URL = "";

/**
 * Get the URL for a protocol
 */
export function getProtocolUrl(project: string, _poolUrl?: string | null): string {
  // Try exact match first
  const normalizedProject = project.toLowerCase().replace(/[\s_]/g, "-");
  if (PROTOCOL_URLS[normalizedProject]) {
    return PROTOCOL_URLS[normalizedProject];
  }
  
  // Try without dashes
  const noDashes = normalizedProject.replace(/-/g, "");
  if (PROTOCOL_URLS[noDashes]) {
    return PROTOCOL_URLS[noDashes];
  }
  
  // Try original lowercase
  const original = project.toLowerCase();
  if (PROTOCOL_URLS[original]) {
    return PROTOCOL_URLS[original];
  }
  
  return DEFAULT_URL;
}

/**
 * Excluded assets - memecoins and other assets we don't want to show
 */
const EXCLUDED_ASSETS = [
  "NOT",      // Notcoin - memecoin
  "DOGS",     // Dogs - memecoin
  "HMSTR",    // Hamster - memecoin
  "CATI",     // Catizen - memecoin
  "REDO",     // Memecoin
  "JETTON",   // Generic/spam
  "PUNK",     // Memecoin
  "ANON",     // Memecoin
];

/**
 * Check if an asset should be excluded
 */
export function isExcludedAsset(symbol: string): boolean {
  const upperSymbol = symbol.toUpperCase();
  return EXCLUDED_ASSETS.some(excluded => 
    upperSymbol === excluded || 
    upperSymbol.startsWith(excluded + "-") ||
    upperSymbol.endsWith("-" + excluded) ||
    upperSymbol.includes("-" + excluded + "-")
  );
}

/**
 * ETH and related assets - NOT included in TON yields
 * These are TAC-bridged Ethereum assets we want to exclude
 */
const ETH_ASSETS = [
  "ETH",
  "WETH",
  // Lido
  "stETH",
  "wstETH",
  "STETH",
  "WSTETH",
  // Rocket Pool
  "rETH",
  "RETH",
  // Kelp
  "rsETH",
  "wrsETH",
  "RSETH",
  "WRSETH",
  // Puffer
  "pufETH",
  "PUFETH",
  // EtherFi
  "eETH",
  "weETH",
  "EETH",
  "WEETH",
];

/**
 * Check if an asset is an ETH asset (should be excluded from our feeds)
 */
export function isEthAsset(symbol: string): boolean {
  const upperSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return ETH_ASSETS.some(eth => 
    upperSymbol === eth.replace(/[^A-Z0-9]/g, "") || 
    upperSymbol.startsWith(eth.replace(/[^A-Z0-9]/g, ""))
  );
}

/**
 * Stablecoin asset identifiers
 * Includes native TON stables and TAC-bridged assets
 */
const STABLE_ASSETS = [
  // Native/Common
  "USDT",
  "USD₮",
  "USDC",
  "DAI",
  // Ethena
  "USDE",
  "SUSDE",
  "TSUSDE",
  // Resolv
  "USR",
  "RLP",
  "WSTUSR",
  "STUSR",
  // Usual
  "USD0",
  "USD0++",
  // USN
  "USN",
  "SUSN",
  // Other stables
  "TUSD",
  "BUSD",
  "FRAX",
  "LUSD",
];

/**
 * Bitcoin asset identifiers
 */
const BTC_ASSETS = [
  "cbBTC",
  "WBTC",
  "tBTC",
  "BTC",
  "LBTC",
  "M-BTC",
  "MBTC",
  "uniBTC",
];

/**
 * The exact set of native/LST symbols that count as "TON-correlated".
 * We match these EXACTLY (not by substring) so that lookalike tokens which
 * merely contain "TON"/"GRAM" as a substring — e.g. STON, GEMSTON, sTONks,
 * TONNEL, JETTON — are never treated as native and grouped into the GRAM
 * section. Single tokens in the GRAM section are checked against this list
 * too (isSingleAssetInCategory). Add a new symbol here only if it is a
 * genuine TON LST.
 *
 * Keep both ticker generations. After the TON -> GRAM rename (June 2026)
 * providers switch tickers one by one: Swap.coffee started returning Hipo as
 * GRAM/hGRAM in November 2026, and the row silently disappeared because only
 * HTON was listed here. The GRAM-era names below cover the renames that have
 * not happened yet.
 */
const NATIVE_TON_ASSETS = new Set([
  // Pre-rename tickers
  "TON",
  "TSTON",
  "STTON",
  "HTON",
  "BMTON",
  "WTON",
  // GRAM-era tickers
  "GRAM",
  "TSGRAM",
  "STGRAM",
  "HGRAM",
  "BMGRAM",
  "WGRAM",
  // KTON's and Stakee's tokens (their tickers did not change with the rename)
  "KTON",
  "STAKED",
  // WSTON (TON Whales liquid staking) is left out on purpose: its row is built
  // by the on-chain engine, and listing it would only add DeDust's GRAM-wsTON
  // pool, which paid about 0% in November 2026.
]);

/**
 * Returns true only for genuine native/LST TON assets (exact symbol match).
 */
function isNativeTonAsset(asset: string): boolean {
  return NATIVE_TON_ASSETS.has(asset.toUpperCase());
}

/**
 * Protocols with a confirmed exploit. Their rows stay in the post (the owner's
 * rule is to flag risk, not hide it) but are marked "🚨 Hacked", shown without
 * TVL (the TVL that data providers report is frozen after the exploit) and
 * never enter the TOP-5. Keys are display names (YieldOpportunity.source).
 */
const HACKED_PROTOCOLS: ReadonlySet<string> = new Set([
  // Unbacked mint of about $1.05M between 2026-09-30 and 2026-10-16
  // (DefiLlama hacks database); protocol TVL fell 91% on 2026-11-14. Since
  // 2026-11-27 its rows are not shown at all (owner's choice: the protocol is
  // dead and its APY frozen; DISABLED_PROTOCOLS in defillama.ts and the
  // Swap.coffee filter). The entry stays so the flag applies if a source
  // brings a row back.
  "Affluent",
]);

/**
 * True for protocols listed in HACKED_PROTOCOLS.
 */
export function isHackedProtocol(source: string): boolean {
  return HACKED_PROTOCOLS.has(source);
}

/**
 * How tickers are written in the post. Some sources send them in capitals
 * (DefiLlama's "TSUSDE", "GRAM-TSTON"); the post uses each token's own
 * spelling. Display only: history keys keep the source's spelling.
 */
const TICKER_SPELLINGS: Readonly<Record<string, string>> = {
  TSUSDE: "tsUSDe",
  SUSDE: "sUSDe",
  USDE: "USDe",
  TSTON: "tsTON",
  TSGRAM: "tsGRAM",
  STTON: "stTON",
  STGRAM: "stGram", // Telegram's staked GRAM (the "Money" wallet) writes it this way
  HTON: "hTON",
  HGRAM: "hGRAM",
  BMTON: "bmTON",
  BMGRAM: "bmGRAM",
  WSTON: "wsTON",
};

/** A symbol or pair ("GRAM-TSTON") with each token in its usual spelling */
export function displayTicker(symbol: string): string {
  return symbol
    .split("-")
    .map((part) => TICKER_SPELLINGS[part.toUpperCase()] ?? part)
    .join("-");
}

/**
 * Correlated pairs - assets that move together (no impermanent loss risk)
 */
const CORRELATED_PAIRS: Record<AssetType, string[][]> = {
  // TON/GRAM and LSTs are correlated (TON token renamed to GRAM).
  // Reference only: isCorrelatedPair and pairBelongsToCategory decide TON
  // pairs with NATIVE_TON_ASSETS, so new LST tickers belong there.
  TON: [
    ["TON", "TSTON"],
    ["TON", "STTON"],
    ["TON", "HTON"],
    ["TON", "BMTON"],
    ["GRAM", "TSTON"],
    ["GRAM", "STTON"],
    ["GRAM", "HTON"],
    ["GRAM", "BMTON"],
    ["GRAM", "TON"],
    ["TSTON", "STTON"],
    ["TSTON", "HTON"],
    ["STTON", "HTON"],
    ["STTON", "BMTON"],
  ],
  // Stablecoins are correlated with each other
  STABLE: [
    ["USDT", "USDC"],
    ["USDT", "USDE"],
    ["USDT", "USN"],
    ["USDT", "USD0"],
    ["USDT", "USR"],
    ["USDT", "DAI"],
    ["USDC", "USDE"],
    ["USDC", "USN"],
    ["USDC", "USD0"],
    ["USDC", "USR"],
    ["USDE", "USN"],
    ["USDE", "USD0"],
    ["USDE", "USR"],
    ["USDE", "SUSDE"],
    ["USDE", "TSUSDE"],  // tsUSDE is staked USDE
    ["TSUSDE", "SUSDE"], // tsUSDE and sUSDE are the same asset
    ["TSUSDE", "USDT"],  // tsUSDE-USDT is correlated (both stablecoins)
    ["TSUSDE", "USDC"],  // tsUSDE-USDC is correlated (both stablecoins)
    ["USN", "USD0"],
    ["USN", "USR"],
    ["USD0", "USR"],
    ["USR", "WSTUSR"],
    ["USR", "RLP"],
  ],
  // BTC variants are correlated
  BTC: [
    ["BTC", "WBTC"],
    ["BTC", "cbBTC"],
    ["BTC", "LBTC"],
    ["cbBTC", "LBTC"],
    ["cbBTC", "WBTC"],
    ["LBTC", "WBTC"],
    ["cbBTC", "MBTC"],
    ["cbBTC", "uniBTC"],
    ["LBTC", "uniBTC"],
    ["WBTC", "uniBTC"],
  ],
  // ETH LSTs and variants are correlated
  ETH: [
    ["ETH", "WETH"],
    ["ETH", "STETH"],
    ["ETH", "WSTETH"],
    ["ETH", "RETH"],
    ["ETH", "RSETH"],
    ["ETH", "WRSETH"],
    ["ETH", "PUFETH"],
    ["ETH", "EETH"],
    ["ETH", "WEETH"],
    ["WETH", "STETH"],
    ["WETH", "WSTETH"],
    ["WETH", "RETH"],
    ["WETH", "RSETH"],
    ["WETH", "WRSETH"],
    ["WETH", "PUFETH"],
    ["WETH", "EETH"],
    ["WETH", "WEETH"],
    ["STETH", "WSTETH"],
    ["STETH", "RETH"],
    ["WSTETH", "RETH"],
    ["RSETH", "WRSETH"],
    ["EETH", "WEETH"],
  ],
};

/**
 * Classify an asset symbol into asset type category
 */
export function classifyAsset(symbol: string): AssetType {
  const upperSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/g, "");
  
  // Check for stablecoins first (most specific)
  if (STABLE_ASSETS.some(stable => upperSymbol.includes(stable.replace(/[^A-Z0-9]/g, "")))) {
    return "STABLE";
  }
  
  // Check for BTC assets
  if (BTC_ASSETS.some(btc => upperSymbol.includes(btc.replace(/[^A-Z0-9]/g, "")))) {
    return "BTC";
  }

  // Check for ETH assets (use includes so vault names like "Re7 WETH V2 vault on Morpho" are caught)
  if (ETH_ASSETS.some(eth => upperSymbol.includes(eth.replace(/[^A-Z0-9]/g, "")))) {
    return "ETH";
  }
  
  // Default to TON category
  return "TON";
}

/**
 * Check if a symbol represents a single asset (not a pair/LP)
 */
export function isSingleAsset(symbol: string): boolean {
  // LP tokens usually have "-" or "/" in the name
  return !symbol.includes("-") && !symbol.includes("/");
}

/**
 * Whether a single token belongs to a section. In the GRAM section only GRAM
 * itself and its liquid staking tokens count, by the same exact-ticker list
 * as pairs: classifyAsset() puts every symbol it does not recognise into the
 * GRAM class, so one-token lending markets for unrelated jettons (HYDRA,
 * KINGY, GRM and durev from Swap.coffee's "coffin" provider, in the posts of
 * 2026-06-01 to 2026-11-11) used to land there. GRM is the jetton "Grm", not
 * GRAM. The other sections keep classifyAsset()'s rules.
 */
export function isSingleAssetInCategory(symbol: string, assetType: AssetType): boolean {
  return assetType === "TON" ? isNativeTonAsset(symbol) : classifyAsset(symbol) === assetType;
}

/** Log line for a single token left out of its section */
export function leftOutNote(asset: string, assetType: AssetType): string {
  return assetType === "TON"
    ? `${asset}: left out of the GRAM section (not GRAM or a listed GRAM staking token)`
    : `${asset}: left out of the ${assetType} section`;
}

/**
 * Parse LP pair symbol into two assets
 * e.g., "TON-USDT" -> ["TON", "USDT"]
 */
export function parseLpPair(symbol: string): [string, string] | null {
  const parts = symbol.split(/[-\/]/);
  
  // Handle 2-part symbols (standard LP pairs)
  if (parts.length === 2) {
    return [parts[0].toUpperCase(), parts[1].toUpperCase()];
  }
  
  // Handle multi-part symbols with vault/pool identifiers
  // Examples: TSUSDE-USDT-VAULT7, TON-TSTON-TSUSDE-USDT-XAUT0, TSUSDE-USDE-USDT
  if (parts.length >= 3) {
    // Filter out known vault/pool suffixes
    const vaultSuffixes = ["VAULT", "POOL", "LP", "XAUT", "MAIN", "STABLE", "ALTS"];
    const assetParts = parts.filter(part => {
      const upperPart = part.toUpperCase();
      // Remove parts that are vault suffixes or numbers
      return !vaultSuffixes.some(suffix => upperPart.includes(suffix)) && 
             !/^\d+$/.test(part); // Remove numeric parts like "7" in "VAULT7"
    });
    
    // If we have exactly 2 assets after filtering, use them
    if (assetParts.length === 2) {
      return [assetParts[0].toUpperCase(), assetParts[1].toUpperCase()];
    }
    
    // If we have 3+ assets (multi-asset pool), take first 2 as primary pair
    if (assetParts.length >= 3) {
      // For pools like TSUSDE-USDE-USDT, we want to identify the main pair
      // Take the first two non-duplicate assets
      const uniqueAssets = [...new Set(assetParts.map(p => p.toUpperCase()))];
      if (uniqueAssets.length >= 2) {
        return [uniqueAssets[0], uniqueAssets[1]];
      }
    }
  }
  
  return null;
}

/**
 * Check if a pool is a TON-USDT liquidity pool
 * Returns true ONLY for exact TON-USDT or USDT-TON pairs
 * Excludes LSTs (tsTON, stTON, etc.) and other tokens (STON, TONNEL, etc.)
 */
export function isTonUsdtPool(symbol: string): boolean {
  const pair = parseLpPair(symbol);
  if (!pair) {
    return false;
  }
  
  let [asset1, asset2] = pair;
  
  // Normalize unicode USDT variants (USD₮ -> USDT)
  asset1 = asset1.replace(/USD₮/g, "USDT");
  asset2 = asset2.replace(/USD₮/g, "USDT");
  
  // Check for EXACT "TON"/"GRAM" (not tsTON, TONNEL, STON, etc.)
  // The native token was renamed from TON to GRAM.
  const isTon1 = asset1 === "TON" || asset1 === "GRAM";
  const isTon2 = asset2 === "TON" || asset2 === "GRAM";
  
  // Check for EXACT "USDT" or common variants (tsUSDT, USDT.e)
  const isUsdt1 = asset1 === "USDT" || asset1 === "TSUSDT" || asset1 === "USDT.E";
  const isUsdt2 = asset2 === "USDT" || asset2 === "TSUSDT" || asset2 === "USDT.E";
  
  // One must be TON and the other must be USDT
  return (isTon1 && isUsdt2) || (isTon2 && isUsdt1);
}

/**
 * Check if an LP pair consists of correlated assets
 */
export function isCorrelatedPair(symbol: string, assetType: AssetType): boolean {
  // Single assets are always "correlated" (no IL risk)
  if (isSingleAsset(symbol)) {
    return true;
  }
  
  const pair = parseLpPair(symbol);
  if (!pair) {
    return false;
  }
  
  const [asset1, asset2] = pair;

  // TON: a pair is correlated iff BOTH sides are genuine native/LST assets
  // (exact match). This excludes lookalikes (STON, GEMSTON, sTONks, ...) that
  // merely contain "TON"/"GRAM" as a substring.
  if (assetType === "TON") {
    return isNativeTonAsset(asset1) && isNativeTonAsset(asset2);
  }

  const correlatedPairs = CORRELATED_PAIRS[assetType];
  
  // Check if this pair exists in correlated pairs (order doesn't matter)
  return correlatedPairs.some(([a, b]) => 
    (asset1.includes(a) && asset2.includes(b)) ||
    (asset1.includes(b) && asset2.includes(a))
  );
}

/**
 * Check if an LP pair belongs to a specific asset category
 */
export function pairBelongsToCategory(symbol: string, assetType: AssetType): boolean {
  // Single assets - check directly
  if (isSingleAsset(symbol)) {
    return isSingleAssetInCategory(symbol, assetType);
  }
  
  const pair = parseLpPair(symbol);
  if (!pair) {
    return false;
  }
  
  const [asset1, asset2] = pair;
  
  // For TON category: both assets must be genuine native/LST assets (exact match)
  if (assetType === "TON") {
    return isNativeTonAsset(asset1) && isNativeTonAsset(asset2);
  }
  
  // For STABLE category: both assets should be stablecoins
  if (assetType === "STABLE") {
    const isStable1 = STABLE_ASSETS.some(s => asset1.includes(s.replace(/[^A-Z0-9]/g, "")));
    const isStable2 = STABLE_ASSETS.some(s => asset2.includes(s.replace(/[^A-Z0-9]/g, "")));
    return isStable1 && isStable2;
  }
  
  // For BTC category: both assets should be BTC-related
  if (assetType === "BTC") {
    const isBtc1 = BTC_ASSETS.some(b => asset1.includes(b));
    const isBtc2 = BTC_ASSETS.some(b => asset2.includes(b));
    return isBtc1 && isBtc2;
  }
  
  // For ETH category: both assets should be ETH-related
  if (assetType === "ETH") {
    const isEth1 = ETH_ASSETS.some(e => asset1.includes(e.replace(/[^A-Z0-9]/g, "")));
    const isEth2 = ETH_ASSETS.some(e => asset2.includes(e.replace(/[^A-Z0-9]/g, "")));
    return isEth1 && isEth2;
  }
  
  return false;
}

/**
 * Format protocol name for display
 */
export function formatProtocolName(project: string): string {
  const specialNames: Record<string, string> = {
    "ston-fi": "Ston.fi",
    "ston.fi": "Ston.fi",
    "stonfi": "Ston.fi",
    "dedust": "DeDust",
    "evaa": "EVAA",
    "evaa-protocol": "EVAA",
    "tonstakers": "Tonstakers",
    "tonco": "Tonco",
    "tonco_v2": "Tonco",
    "megaton-finance": "Megaton",
    "bemo": "Bemo",
    "hipo": "Hipo",
    "storm-trade": "Storm Trade",
    "morpho": "Morpho",
    "euler": "Euler",
    "affluent": "Affluent",
    "curve": "Curve",
    "curve-dex": "Curve",
    "fiva": "FIVA",
    "gtc": "GTC",
    "gift_to_credit": "GTC",
    "daolama": "Daolama",
    "swap-coffee": "Swap.coffee",
    "swap.coffee": "Swap.coffee",
    "swapcoffee": "Swap.coffee",
    // TAC dApps
    "carbon": "Carbon",
    "carbon-defi": "Carbon",
    "carbondefi": "Carbon",
    "bancor": "Bancor",
    "snap": "Snap",
    "snap-dex": "Snap",
    "snapdex": "Snap",
  };
  
  const normalized = project.toLowerCase();
  if (specialNames[normalized]) {
    return specialNames[normalized];
  }
  
  // Default: capitalize first letter of each word
  return project
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
