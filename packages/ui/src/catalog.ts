"use client";

import IconComponent from "@ant-design/icons";
import type { IconComponentProps } from "@ant-design/icons/es/components/Icon";
import { App, Checkbox, Tree } from "antd";
import type { ComponentProps, ForwardRefExoticComponent, RefAttributes } from "react";

export {
  Affix, type AffixProps, type AffixRef,
  Alert, type AlertProps, type AlertRef, type ErrorBoundaryProps,
  Anchor, type AnchorProps, type AnchorLinkProps,
  App, type AppProps,
  AutoComplete, type AutoCompleteProps,
  Avatar, type AvatarProps, type AvatarGroupRef,
  BackTop, type BackTopProps,
  Badge, type BadgeProps,
  BorderBeam, type BorderBeamProps, type BorderBeamItem,
  Breadcrumb, type BreadcrumbProps, type BreadcrumbItemProps,
  Calendar, type CalendarProps, type CalendarMode,
  Card, type CardProps, type CardMetaProps,
  Carousel, type CarouselProps, type CarouselRef,
  Cascader, type CascaderProps, type CascaderPanelProps,
  Col, type ColProps,
  Collapse, type CollapseProps,
  ColorPicker, type ColorPickerProps,
  ConfigProvider, type ConfigProviderProps, type ThemeConfig,
  DatePicker, type DatePickerProps,
  Descriptions, type DescriptionsProps,
  Divider, type DividerProps,
  Drawer, type DrawerProps,
  Dropdown, type DropdownProps,
  Empty, type EmptyProps,
  Flex, type FlexProps,
  FloatButton, type FloatButtonProps, type FloatButtonGroupProps,
  Form, type FormProps, type FormItemProps, type FormInstance, type FormRule,
  Grid, type Breakpoint,
  Image, type ImageProps,
  Input, type InputProps, type InputRef,
  InputNumber, type InputNumberProps,
  Layout, type LayoutProps, type SiderProps,
  List, type ListProps,
  Listy, type ListyProps, type ListyRef,
  Masonry, type MasonryProps, type MasonryRef,
  Mentions, type MentionsProps,
  Menu as NavigationMenu, type MenuProps as NavigationMenuProps,
  type MenuItemProps, type MenuRef as NavigationMenuRef,
  Modal, type ModalProps, type ModalFuncProps,
  Pagination, type PaginationProps,
  Popconfirm, type PopconfirmProps,
  Popover, type PopoverProps,
  Progress, type ProgressProps,
  QRCode, type QRCodeProps,
  Radio, type RadioProps, type RadioGroupProps,
  Rate, type RateProps,
  Result, type ResultProps,
  Row, type RowProps,
  Segmented, type SegmentedProps,
  Skeleton, type SkeletonProps,
  Slider, type SliderSingleProps, type SliderRangeProps,
  Space, type SpaceProps,
  Spin, type SpinProps,
  Splitter, type SplitterProps,
  Statistic, type StatisticProps, type StatisticTimerProps,
  Steps, type StepsProps,
  Table, type TableProps, type TableColumnsType, type TableColumnType, type TableRef,
  Tag, type TagProps,
  Timeline, type TimelineProps, type TimelineItemProps,
  TimePicker, type TimePickerProps, type TimeRangePickerProps,
  Tooltip, type TooltipProps,
  Tour, type TourProps, type TourStepProps,
  Transfer, type TransferProps,
  TreeSelect, type TreeSelectProps,
  Typography, type TypographyProps,
  Upload, type UploadProps, type UploadFile, type UploadRef, type DraggerProps,
  Watermark, type WatermarkProps, type WatermarkContent,
  type GetProp, type GetProps, type GetRef, type MessageArgsProps, type NotificationArgsProps,
} from "antd";

export type IconProps = Omit<IconComponentProps, "ref"> & RefAttributes<HTMLSpanElement>;
export const Icon = IconComponent as unknown as ForwardRefExoticComponent<IconProps>;
export { CheckCircleOutlined, EditOutlined, InboxOutlined, PlusOutlined, QuestionCircleOutlined } from "@ant-design/icons";

export const CheckboxGroup = Checkbox.Group;
export const DirectoryTree: typeof Tree.DirectoryTree = Tree.DirectoryTree;
export type CheckboxGroupProps = ComponentProps<typeof CheckboxGroup>;
export type DirectoryTreeProps = ComponentProps<typeof DirectoryTree>;

/** Returns the message, notification, and modal APIs for the nearest UiProvider or App. */
export const useFeedback = App.useApp;
