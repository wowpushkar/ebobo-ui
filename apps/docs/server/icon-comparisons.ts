import { filled, type Entry } from "../src/icon-data.ts";

// Keys are the public Lucide names. Use explicit equivalents for differently named
// controls and for shapes whose first numbered variant has a different meaning.
const tablerNames: Record<string, string> = {
  ArrowDownUp: "ArrowsSort", CalendarDays: "CalendarMonth", ChartColumn: "ChartBar",
  ChartNoAxesColumn: "ChartColumn", Clock3: "Clock", CodeXml: "Code", Ellipsis: "Dots",
  FileChartColumn: "FileAnalytics", Info: "InfoCircle", ListChecks: "ListCheck",
  ListFilter: "Filter", Monitor: "DeviceDesktop", OctagonX: "AlertOctagon",
  PanelLeft: "LayoutSidebar", RotateCcw: "Restore", RussianRuble: "CurrencyRuble",
  SendHorizontal: "Send", Settings2: "AdjustmentsHorizontal", Sheet: "Table",
  SlidersHorizontal: "AdjustmentsHorizontal", Shuffle: "ArrowsShuffle", Zap: "Bolt",
  AlarmClock: "Alarm", AlarmClockOff: "AlarmOff",
  AtSign: "At", Banknote: "CashBanknote", BookOpen: "Book", DollarSign: "CurrencyDollar",
  EllipsisVertical: "DotsVertical", Euro: "CurrencyEuro", FastForward: "PlayerSkipForward",
  Fullscreen: "ArrowsMaximize", Image: "Photo", ImageOff: "PhotoOff", Laptop: "DeviceLaptop",
  LetterB: "Bold", LogIn: "Login", LogOut: "Logout", MessageSquare: "Message", Mic: "Microphone",
  MicOff: "MicrophoneOff", Pause: "PlayerPause", Play: "PlayerPlay", RefreshCw: "Refresh",
  Rewind: "PlayerSkipBack", Save: "DeviceFloppy", ShieldExclamationPoint: "ShieldExclamation",
  Smartphone: "DeviceMobile", Tablet: "DeviceTablet", TextAlignJustify: "AlignJustified",
  Undo: "ArrowBackUp", Redo: "ArrowForwardUp", FaceSlightlySmiling: "MoodSmile",
  FaceSlightlyFrowning: "MoodSad", UsersRound: "UsersGroup",
};

const hugeNames: Record<string, string> = {
  ArrowDown: "ArrowDown02", ArrowLeft: "ArrowLeft02", ArrowRight: "ArrowRight02",
  ArrowUp: "ArrowUp02", ArrowDownUp: "ArrowUpDown", Bell: "Notification02",
  ChevronDown: "ArrowDown01", ChevronLeft: "ArrowLeft01", ChevronRight: "ArrowRight01",
  ChevronUp: "ArrowUp01", Clock3: "Clock01", Ellipsis: "MoreHorizontal",
  House: "Home01", Menu: "Menu01", Settings2: "SlidersHorizontal",
};

type Exports = Record<string, unknown>;

// Use object identity to resolve package aliases back to the catalog's canonical
// entry. Tags are for search only: shared keywords are not evidence of a match.
export function compareIcons(entries: Entry[], lucide: Exports, tabler: Exports, huge: Exports) {
  const aliases = new Map<unknown, string[]>();
  for (const [name, glyph] of Object.entries(lucide)) {
    if (name.startsWith("Lucide") || name.endsWith("Icon")) continue;
    const names = aliases.get(glyph) ?? [];
    names.push(name);
    aliases.set(glyph, names);
  }

  const tabs = new Map<unknown, number>();
  const nodes = new Map<unknown, number>();
  entries.forEach((icon, index) => {
    if (icon.pack === "tabler" && !filled(icon)) tabs.set(tabler[icon.name], index);
    if (icon.pack === "hugeicons") nodes.set(huge[icon.name], index);
  });

  const triples: [number, number, number][] = [];
  entries.forEach(({ pack, name }, index) => {
    // Lucide Bolt is a fastener. The lightning glyph is named Zap.
    if (pack !== "lucide" || name === "Bolt") return;
    const names = [name, ...(aliases.get(lucide[name]) ?? [])];
    const tab = (tablerNames[name] ? [tablerNames[name]] : names)
      .map((key) => tabs.get(tabler["Icon" + key])).find((id) => id !== undefined);
    const node = (hugeNames[name] ? [hugeNames[name]] : names)
      .map((key) => nodes.get(huge[key + "Icon"] ?? huge[key + "01Icon"])).find((id) => id !== undefined);
    if (tab !== undefined && node !== undefined) triples.push([index, tab, node]);
  });
  return triples;
}
