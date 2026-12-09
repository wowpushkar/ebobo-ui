"use client";

import { Table, type TableProps } from "antd";
import type { ComponentRef, ReactNode, Ref } from "react";
import { Button } from "./button.js";

export type DataTableColumns<Row extends object> = NonNullable<TableProps<Row>["columns"]>;

export interface DataTableProps<Row extends object> extends Omit<TableProps<Row>, "dataSource"> {
  /** Rows in the current view. Pass rowKey when the stable key is not named key. */
  rows: readonly Row[];
  /** Column definitions, including cell renderers, local filters and comparators. */
  columns?: TableProps<Row>["columns"];
  /** Stable row identity for pagination and selection. */
  rowKey?: TableProps<Row>["rowKey"];
  /** Settings for local or remotely controlled pagination. */
  pagination?: TableProps<Row>["pagination"];
  /** Enables row selection and can control which keys are selected. */
  rowSelection?: TableProps<Row>["rowSelection"];
  /** Reports pagination, filters, sorting and the action that changed them. */
  onChange?: TableProps<Row>["onChange"];
  /** Displays the loading state while rows are fetched. */
  loading?: TableProps<Row>["loading"];
  /** Enables virtualization for large sets of rows. */
  virtual?: TableProps<Row>["virtual"];
  /** Defines the horizontal or vertical scroll area. */
  scroll?: TableProps<Row>["scroll"];
  /** A request error to display above the table. */
  error?: ReactNode;
  /** Adds a retry button when an error is present. */
  onRetry?: () => void;
  ref?: Ref<ComponentRef<typeof Table>>;
}

/** Displays rows with Ant Design sorting, filters, selection and pagination. */
export function DataTable<Row extends object>({
  rows,
  error,
  onRetry,
  locale,
  size = "small",
  ...props
}: DataTableProps<Row>) {
  const hasError = error != null && error !== false;
  return (
    <div className="ebobo-data-table">
      {hasError && (
        <div className="ebobo-table-error">
          <div className="ebobo-table-error-message" role="alert">{error}</div>
          {onRetry && <Button variant="outline" size="sm" onClick={onRetry}>Повторить</Button>}
        </div>
      )}
      <Table<Row> {...props} locale={locale} size={size} dataSource={rows} />
    </div>
  );
}
