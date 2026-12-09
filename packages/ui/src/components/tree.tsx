"use client";

import { Tree as AntTree, type TreeProps as AntTreeProps } from "antd";
import type { BasicDataNode, DataNode } from "antd/es/tree/index.js";
import type { ComponentRef, Ref } from "react";

export type TreeNode = DataNode;

export interface TreeProps<Node extends BasicDataNode = DataNode> extends Omit<AntTreeProps<Node>, "treeData"> {
  /** Hierarchical nodes with a stable key per node. */
  nodes: AntTreeProps<Node>["treeData"];
  /** Shows a checkbox beside each checkable node. */
  checkable?: AntTreeProps<Node>["checkable"];
  /** Controls which branches are open. */
  expandedKeys?: AntTreeProps<Node>["expandedKeys"];
  defaultExpandedKeys?: AntTreeProps<Node>["defaultExpandedKeys"];
  /** Controls the selected node keys. */
  selectedKeys?: AntTreeProps<Node>["selectedKeys"];
  defaultSelectedKeys?: AntTreeProps<Node>["defaultSelectedKeys"];
  /** Controls checked nodes. With checkStrictly, also accepts half-checked keys. */
  checkedKeys?: AntTreeProps<Node>["checkedKeys"];
  defaultCheckedKeys?: AntTreeProps<Node>["defaultCheckedKeys"];
  onExpand?: AntTreeProps<Node>["onExpand"];
  onSelect?: AntTreeProps<Node>["onSelect"];
  onCheck?: AntTreeProps<Node>["onCheck"];
  /** Loads children when a branch is opened. */
  loadData?: AntTreeProps<Node>["loadData"];
  ref?: Ref<ComponentRef<typeof AntTree>>;
}

/** Displays hierarchical data with disclosure, selection and optional checkboxes. */
export function Tree<Node extends BasicDataNode = DataNode>({ nodes, ...props }: TreeProps<Node>) {
  return <AntTree<Node> {...props} treeData={nodes} />;
}
