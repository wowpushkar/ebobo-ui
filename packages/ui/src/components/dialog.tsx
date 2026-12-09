"use client";

import { Modal, type ModalProps } from "antd";

export interface DialogProps extends Omit<ModalProps, "open" | "onOk" | "onCancel"> {
  /** Whether the dialog is visible. */
  open: boolean;
  /** Calls when the dialog requests a change in visibility. */
  onOpenChange: (open: boolean) => void;
  /** Handles confirmation. The caller can close after its action completes. */
  onConfirm?: () => void;
  /** Visible title used as the dialog's accessible name. */
  title?: ModalProps["title"];
  /** Replaces the default confirmation and cancellation controls. */
  footer?: ModalProps["footer"];
  okText?: ModalProps["okText"];
  cancelText?: ModalProps["cancelText"];
  /** Marks the confirmation button busy while an action is pending. */
  confirmLoading?: ModalProps["confirmLoading"];
  /** Unmounts the content after the close transition. */
  destroyOnHidden?: ModalProps["destroyOnHidden"];
}

/** Presents a modal decision or a short form. Omit onConfirm to close on confirmation. */
export function Dialog({ open, onOpenChange, onConfirm, centered = true, ...props }: DialogProps) {
  return (
    <Modal
      {...props}
      centered={centered}
      open={open}
      onOk={onConfirm ?? (() => onOpenChange(false))}
      onCancel={() => onOpenChange(false)}
    />
  );
}
