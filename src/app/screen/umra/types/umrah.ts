export interface UmrahListItem {
  id: number;
  title: string;
  sub_list?: UmrahSubItem[];
  pdf_url?: string;
}

export interface UmrahSubItem {
  id: number;
  title: string;
  action_icon?: string;
  has_sub_menu?: boolean;
  desc?: any;
  pdf_url?: string;
  sub_list?: any;
}

export interface UmrahData {
  list_items: UmrahListItem[];
}
