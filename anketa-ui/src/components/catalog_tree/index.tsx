import React, { useContext, useEffect, useState } from 'react';
import {
  type Group,
  type Hierarchical,
  type Item,
  ItemObject,
  ItemType,
  type Section,
} from '@dateo/anketa-core';
import { AnketaContext, EvaluationContext } from '../context_provider';
import { Icon } from '../icons';
import { type UiText } from '../../common/ui_text';
import { scrollToItem } from '../../common/scroll';

interface TreeNode {
  path: string;
  label: string;
  help: string;
  /** sections move the focus; groups only scroll to their place on the page */
  isSection: boolean;
  children: TreeNode[];
}

/** Sections and groups as tree entries; questions stay in the main panel (issue #13). */
function nodesFor(item: Item, render: (t: unknown) => string): TreeNode[] {
  const result: TreeNode[] = [];
  item.children.forEach((child: Hierarchical) => {
    if (!(child instanceof ItemObject)) {
      return;
    }
    if (child.type === ItemType.Section) {
      const section = child as Section;
      if (!section.visible || section.navVisible === false) {
        return;
      }
      result.push({
        path: section.path,
        label: render(section.title),
        help: render(section.help),
        isSection: true,
        children: nodesFor(section, render),
      });
    } else if (child.type === ItemType.Group) {
      const group = child as Group;
      if (!group.visible) {
        return;
      }
      result.push({
        path: group.path,
        label: render(group.title),
        help: render(group.help),
        isSection: false,
        children: nodesFor(group, render),
      });
    }
  });
  return result;
}

/** The paths of all ancestors of an item path, shortest first. */
function ancestors(path: string): string[] {
  const parts = path.split('.');
  return parts.slice(1).map((_, i) => parts.slice(0, i + 1).join('.'));
}

export interface CatalogTreeProps {
  t: UiText;
  onNavigate?: () => void;
}

export const CatalogTree = ({ t, onNavigate }: CatalogTreeProps): JSX.Element => {
  const ctx = useContext(AnketaContext);
  const evalCtx = useContext(EvaluationContext);
  const [open, setOpen] = useState<Set<string>>(
    () => new Set([...ancestors(evalCtx.focusItem), evalCtx.focusItem])
  );
  const [current, setCurrent] = useState(evalCtx.focusItem);

  // the path to the current entry is open on first load and after a catalog switch
  useEffect(() => {
    setOpen((prev) => new Set([...prev, ...ancestors(evalCtx.focusItem), evalCtx.focusItem]));
    setCurrent(evalCtx.focusItem);
  }, [evalCtx.focusItem, ctx.catalog]);

  const render = (m: unknown): string => ctx.i18nContext.render(m as never);
  // built on every evaluation, so the tree follows answers that show or hide sections
  const nodes = nodesFor(ctx.catalog, render);

  const toggle = (path: string): void => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const activate = (node: TreeNode, e: React.MouseEvent<HTMLAnchorElement>): void => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setCurrent(node.path);
    if (node.isSection) {
      evalCtx.setFocus(node.path);
    } else {
      scrollToItem(node.path);
    }
    onNavigate?.();
  };

  // WAI-ARIA tree keys: up and down move, right opens, left closes or goes to the parent
  const onKeyDown = (node: TreeNode, e: React.KeyboardEvent<HTMLAnchorElement>): void => {
    const rows = Array.from(
      e.currentTarget.closest('.tree')?.querySelectorAll<HTMLAnchorElement>('.tree-row > a') ?? []
    );
    const i = rows.indexOf(e.currentTarget);
    const isOpen = open.has(node.path);
    if (e.key === 'ArrowDown') {
      rows[i + 1]?.focus();
    } else if (e.key === 'ArrowUp') {
      rows[i - 1]?.focus();
    } else if (e.key === 'ArrowRight' && node.children.length > 0) {
      if (isOpen) {
        rows[i + 1]?.focus();
      } else {
        toggle(node.path);
      }
    } else if (e.key === 'ArrowLeft') {
      if (isOpen && node.children.length > 0) {
        toggle(node.path);
      } else {
        const parent = node.path.split('.').slice(0, -1).join('.');
        rows.find((r) => r.dataset.path === parent)?.focus();
      }
    } else if (e.key === 'Home') {
      rows[0]?.focus();
    } else if (e.key === 'End') {
      rows[rows.length - 1]?.focus();
    } else {
      return;
    }
    e.preventDefault();
  };

  const renderNodes = (list: TreeNode[], level: number): JSX.Element[] =>
    list.map((node) => {
      const hasChildren = node.children.length > 0;
      const isOpen = open.has(node.path);
      return (
        <li
          key={node.path}
          role="treeitem"
          aria-level={level}
          aria-expanded={hasChildren ? isOpen : undefined}
          aria-selected={current === node.path}
        >
          <div className="tree-row" aria-current={current === node.path ? 'true' : undefined}>
            {hasChildren ? (
              <button
                type="button"
                className="tree-tog"
                tabIndex={-1}
                aria-label={`${isOpen ? t.collapse : t.expand}: ${node.label}`}
                aria-expanded={isOpen}
                onClick={() => toggle(node.path)}
              >
                <Icon name="chevron-right" size={14} />
              </button>
            ) : (
              <span className="tree-leaf" />
            )}
            <a
              href={'#' + node.path}
              data-path={node.path}
              title={node.help !== '' ? `${node.label}\n${node.help}` : node.label}
              onClick={(e) => activate(node, e)}
              onKeyDown={(e) => onKeyDown(node, e)}
            >
              {node.label}
            </a>
          </div>
          {hasChildren && isOpen ? (
            <ul role="group">{renderNodes(node.children, level + 1)}</ul>
          ) : null}
        </li>
      );
    });

  return (
    <ul className="tree" role="tree" aria-label={render(ctx.catalog.title)}>
      {renderNodes(nodes, 1)}
    </ul>
  );
};
