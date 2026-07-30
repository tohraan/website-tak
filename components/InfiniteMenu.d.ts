import type { FC } from "react";

export interface InfiniteMenuItem {
  image: string;
  link: string;
  title: string;
  description: string;
}

export interface InfiniteMenuProps {
  items?: InfiniteMenuItem[];
  scale?: number;
}

declare const InfiniteMenu: FC<InfiniteMenuProps>;
export default InfiniteMenu;
