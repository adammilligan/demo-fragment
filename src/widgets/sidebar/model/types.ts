export interface INavItem {
  Icon: React.FunctionComponent<React.SVGAttributes<SVGElement>>;
  path: string;
  isFillIcon?: boolean;
  label: string;
  isExpanded?: boolean;
}
