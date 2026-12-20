"use client";

import { createIcon } from "./create-icon.js";
import {
  ArrowDown as LArrowDown, ArrowDownUp as LArrowDownUp, ArrowLeft as LArrowLeft,
  ArrowRight as LArrowRight, ArrowUp as LArrowUp, ArrowUpRight as LArrowUpRight, Bell as LBell,
  Box as LBox, CalendarDays as LCalendarDays, ChartColumn as LChartColumn,
  ChartNoAxesColumn as LChartNoAxesColumn, Check as LCheck, ChevronDown as LChevronDown,
  ChevronLeft as LChevronLeft, ChevronRight as LChevronRight, ChevronUp as LChevronUp,
  CircleCheck as LCircleCheck, CircleX as LCircleX, Clock3 as LClock3, CodeXml as LCodeXml,
  Copy as LCopy, CreditCard as LCreditCard, Download as LDownload, Ellipsis as LEllipsis,
  Eye as LEye, EyeOff as LEyeOff,
  FileChartColumn as LFileChartColumn, FileCode as LFileCode, FileSpreadsheet as LFileSpreadsheet,
  FileText as LFileText, Inbox as LInbox, Info as LInfo, LayoutDashboard as LLayoutDashboard,
  Link as LLink, ListChecks as LListChecks, ListFilter as LListFilter, Loader2 as LLoader2,
  Menu as LMenu, Minus as LMinus, Monitor as LMonitor, Moon as LMoon, OctagonX as LOctagonX,
  PanelLeft as LPanelLeft, Pencil as LPencil, Pin as LPin, Plus as LPlus, RotateCcw as LRotateCcw,
  RussianRuble as LRussianRuble, Search as LSearch, SendHorizontal as LSendHorizontal,
  Settings2 as LSettings2, Sheet as LSheet, ShoppingBag as LShoppingBag,
  SlidersHorizontal as LSlidersHorizontal, Sun as LSun, TriangleAlert as LTriangleAlert, X as LX,
  Shuffle as LShuffle, Undo as LUndo, Zap as LZap,
} from "lucide-react";
import {
  IconAdjustmentsHorizontal, IconAlertOctagon, IconAlertTriangle, IconArrowDown, IconArrowLeft,
  IconArrowRight, IconArrowUp, IconArrowUpRight, IconArrowsSort, IconBell, IconBolt, IconBox,
  IconCalendarMonth, IconChartBar, IconChartColumn, IconCheck, IconChevronDown, IconChevronLeft,
  IconChevronRight, IconChevronUp, IconCircleCheck, IconCircleX, IconClock, IconCode, IconCopy,
  IconCreditCard, IconCurrencyRuble, IconDeviceDesktop, IconDots, IconDownload, IconEye, IconEyeOff, IconFileAnalytics,
  IconFileCode, IconFileSpreadsheet, IconFileText, IconFilter, IconInbox, IconInfoCircle,
  IconLayoutDashboard, IconLayoutSidebar, IconLink, IconListCheck, IconLoader2, IconMenu,
  IconMinus, IconMoon, IconPencil, IconPin, IconPlus, IconRestore, IconSearch, IconSend,
  IconShoppingBag, IconSun, IconTable, IconX, IconArrowsShuffle, IconArrowBackUp,
} from "@tabler/icons-react";
import {
  ArrowDown01Icon, ArrowDown02Icon, ArrowLeft01Icon, ArrowLeft02Icon, ArrowRight01Icon,
  ArrowRight02Icon, ArrowUp01Icon, ArrowUp02Icon, ArrowUpDownIcon, ArrowUpRight01Icon, BoxIcon,
  CalendarDaysIcon, ChartColumnIcon, ChartNoAxesColumnIcon, CheckIcon, CircleCheckIcon,
  CircleXIcon, Clock01Icon, CodeXmlIcon, CopyIcon, CreditCardIcon, Download01Icon, EyeIcon, EyeOffIcon,
  FileChartColumnIcon, FileCodeIcon, FileSpreadsheetIcon, FileTextIcon, InboxIcon, InfoIcon,
  LayoutDashboardIcon, LinkIcon, ListChecksIcon, ListFilterIcon, LoaderCircleIcon, Menu01Icon,
  MinusIcon, MonitorIcon, MoonIcon, MoreHorizontalIcon, Notification02Icon, OctagonXIcon,
  PanelLeftIcon, PencilIcon, PinIcon, PlusIcon, RotateCcwIcon, RussianRubleIcon, Search01Icon,
  SendHorizontalIcon, SheetIcon, ShoppingBag01Icon, SlidersHorizontalIcon, Sun01Icon,
  TriangleAlertIcon, XIcon, ZapIcon, ShuffleIcon, UndoIcon,
} from "@hugeicons/core-free-icons";

// Static named imports allow bundlers to drop unused roles in @ebobo/ui/icons.
export const ArrowDown = /* @__PURE__ */ createIcon({ lucide: LArrowDown, tabler: IconArrowDown, hugeicons: ArrowDown02Icon });
export const ArrowDownUp = /* @__PURE__ */ createIcon({ lucide: LArrowDownUp, tabler: IconArrowsSort, hugeicons: ArrowUpDownIcon });
export const ArrowLeft = /* @__PURE__ */ createIcon({ lucide: LArrowLeft, tabler: IconArrowLeft, hugeicons: ArrowLeft02Icon });
export const ArrowRight = /* @__PURE__ */ createIcon({ lucide: LArrowRight, tabler: IconArrowRight, hugeicons: ArrowRight02Icon });
export const ArrowUp = /* @__PURE__ */ createIcon({ lucide: LArrowUp, tabler: IconArrowUp, hugeicons: ArrowUp02Icon });
export const ArrowUpRight = /* @__PURE__ */ createIcon({ lucide: LArrowUpRight, tabler: IconArrowUpRight, hugeicons: ArrowUpRight01Icon });
export const Bell = /* @__PURE__ */ createIcon({ lucide: LBell, tabler: IconBell, hugeicons: Notification02Icon });
export const Box = /* @__PURE__ */ createIcon({ lucide: LBox, tabler: IconBox, hugeicons: BoxIcon });
export const CalendarDays = /* @__PURE__ */ createIcon({ lucide: LCalendarDays, tabler: IconCalendarMonth, hugeicons: CalendarDaysIcon });
export const ChartColumn = /* @__PURE__ */ createIcon({ lucide: LChartColumn, tabler: IconChartBar, hugeicons: ChartColumnIcon });
export const ChartNoAxesColumn = /* @__PURE__ */ createIcon({ lucide: LChartNoAxesColumn, tabler: IconChartColumn, hugeicons: ChartNoAxesColumnIcon });
export const Check = /* @__PURE__ */ createIcon({ lucide: LCheck, tabler: IconCheck, hugeicons: CheckIcon });
export const ChevronDown = /* @__PURE__ */ createIcon({ lucide: LChevronDown, tabler: IconChevronDown, hugeicons: ArrowDown01Icon });
export const ChevronLeft = /* @__PURE__ */ createIcon({ lucide: LChevronLeft, tabler: IconChevronLeft, hugeicons: ArrowLeft01Icon });
export const ChevronRight = /* @__PURE__ */ createIcon({ lucide: LChevronRight, tabler: IconChevronRight, hugeicons: ArrowRight01Icon });
export const ChevronUp = /* @__PURE__ */ createIcon({ lucide: LChevronUp, tabler: IconChevronUp, hugeicons: ArrowUp01Icon });
export const CircleCheck = /* @__PURE__ */ createIcon({ lucide: LCircleCheck, tabler: IconCircleCheck, hugeicons: CircleCheckIcon });
export const CircleX = /* @__PURE__ */ createIcon({ lucide: LCircleX, tabler: IconCircleX, hugeicons: CircleXIcon });
export const Clock3 = /* @__PURE__ */ createIcon({ lucide: LClock3, tabler: IconClock, hugeicons: Clock01Icon });
export const CodeXml = /* @__PURE__ */ createIcon({ lucide: LCodeXml, tabler: IconCode, hugeicons: CodeXmlIcon });
export const Copy = /* @__PURE__ */ createIcon({ lucide: LCopy, tabler: IconCopy, hugeicons: CopyIcon });
export const CreditCard = /* @__PURE__ */ createIcon({ lucide: LCreditCard, tabler: IconCreditCard, hugeicons: CreditCardIcon });
export const Download = /* @__PURE__ */ createIcon({ lucide: LDownload, tabler: IconDownload, hugeicons: Download01Icon });
export const Ellipsis = /* @__PURE__ */ createIcon({ lucide: LEllipsis, tabler: IconDots, hugeicons: MoreHorizontalIcon });
export const Eye = /* @__PURE__ */ createIcon({ lucide: LEye, tabler: IconEye, hugeicons: EyeIcon });
export const EyeOff = /* @__PURE__ */ createIcon({ lucide: LEyeOff, tabler: IconEyeOff, hugeicons: EyeOffIcon });
export const FileChartColumn = /* @__PURE__ */ createIcon({ lucide: LFileChartColumn, tabler: IconFileAnalytics, hugeicons: FileChartColumnIcon });
export const FileCode = /* @__PURE__ */ createIcon({ lucide: LFileCode, tabler: IconFileCode, hugeicons: FileCodeIcon });
export const FileSpreadsheet = /* @__PURE__ */ createIcon({ lucide: LFileSpreadsheet, tabler: IconFileSpreadsheet, hugeicons: FileSpreadsheetIcon });
export const FileText = /* @__PURE__ */ createIcon({ lucide: LFileText, tabler: IconFileText, hugeicons: FileTextIcon });
export const Inbox = /* @__PURE__ */ createIcon({ lucide: LInbox, tabler: IconInbox, hugeicons: InboxIcon });
export const Info = /* @__PURE__ */ createIcon({ lucide: LInfo, tabler: IconInfoCircle, hugeicons: InfoIcon });
export const LayoutDashboard = /* @__PURE__ */ createIcon({ lucide: LLayoutDashboard, tabler: IconLayoutDashboard, hugeicons: LayoutDashboardIcon });
export const Link = /* @__PURE__ */ createIcon({ lucide: LLink, tabler: IconLink, hugeicons: LinkIcon });
export const ListChecks = /* @__PURE__ */ createIcon({ lucide: LListChecks, tabler: IconListCheck, hugeicons: ListChecksIcon });
export const ListFilter = /* @__PURE__ */ createIcon({ lucide: LListFilter, tabler: IconFilter, hugeicons: ListFilterIcon });
export const Loader2 = /* @__PURE__ */ createIcon({ lucide: LLoader2, tabler: IconLoader2, hugeicons: LoaderCircleIcon });
export const Menu = /* @__PURE__ */ createIcon({ lucide: LMenu, tabler: IconMenu, hugeicons: Menu01Icon });
export const Minus = /* @__PURE__ */ createIcon({ lucide: LMinus, tabler: IconMinus, hugeicons: MinusIcon });
export const Monitor = /* @__PURE__ */ createIcon({ lucide: LMonitor, tabler: IconDeviceDesktop, hugeicons: MonitorIcon });
export const Moon = /* @__PURE__ */ createIcon({ lucide: LMoon, tabler: IconMoon, hugeicons: MoonIcon });
export const OctagonX = /* @__PURE__ */ createIcon({ lucide: LOctagonX, tabler: IconAlertOctagon, hugeicons: OctagonXIcon });
export const PanelLeft = /* @__PURE__ */ createIcon({ lucide: LPanelLeft, tabler: IconLayoutSidebar, hugeicons: PanelLeftIcon });
export const Pencil = /* @__PURE__ */ createIcon({ lucide: LPencil, tabler: IconPencil, hugeicons: PencilIcon });
export const Pin = /* @__PURE__ */ createIcon({ lucide: LPin, tabler: IconPin, hugeicons: PinIcon });
export const Plus = /* @__PURE__ */ createIcon({ lucide: LPlus, tabler: IconPlus, hugeicons: PlusIcon });
export const RotateCcw = /* @__PURE__ */ createIcon({ lucide: LRotateCcw, tabler: IconRestore, hugeicons: RotateCcwIcon });
export const RussianRuble = /* @__PURE__ */ createIcon({ lucide: LRussianRuble, tabler: IconCurrencyRuble, hugeicons: RussianRubleIcon });
export const Search = /* @__PURE__ */ createIcon({ lucide: LSearch, tabler: IconSearch, hugeicons: Search01Icon });
export const SendHorizontal = /* @__PURE__ */ createIcon({ lucide: LSendHorizontal, tabler: IconSend, hugeicons: SendHorizontalIcon });
export const Settings2 = /* @__PURE__ */ createIcon({ lucide: LSettings2, tabler: IconAdjustmentsHorizontal, hugeicons: SlidersHorizontalIcon });
export const Sheet = /* @__PURE__ */ createIcon({ lucide: LSheet, tabler: IconTable, hugeicons: SheetIcon });
export const ShoppingBag = /* @__PURE__ */ createIcon({ lucide: LShoppingBag, tabler: IconShoppingBag, hugeicons: ShoppingBag01Icon });
export const Shuffle = /* @__PURE__ */ createIcon({ lucide: LShuffle, tabler: IconArrowsShuffle, hugeicons: ShuffleIcon });
export const SlidersHorizontal = /* @__PURE__ */ createIcon({ lucide: LSlidersHorizontal, tabler: IconAdjustmentsHorizontal, hugeicons: SlidersHorizontalIcon });
export const Sun = /* @__PURE__ */ createIcon({ lucide: LSun, tabler: IconSun, hugeicons: Sun01Icon });
export const TriangleAlert = /* @__PURE__ */ createIcon({ lucide: LTriangleAlert, tabler: IconAlertTriangle, hugeicons: TriangleAlertIcon });
export const Undo = /* @__PURE__ */ createIcon({ lucide: LUndo, tabler: IconArrowBackUp, hugeicons: UndoIcon });
export const X = /* @__PURE__ */ createIcon({ lucide: LX, tabler: IconX, hugeicons: XIcon });
export const Zap = /* @__PURE__ */ createIcon({ lucide: LZap, tabler: IconBolt, hugeicons: ZapIcon });
