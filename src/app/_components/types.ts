import { ReactElement, Dispatch, SetStateAction } from "react";

export interface CardProps {
  title: string;
  weight: string;
  height: string;
  color: string;
  body: ReactElement;
  hasButtons?: boolean;
  buttons?: ReactElement;
}

type stringObject = {
  data: string[];
};

export type headerType = {
  title: string;
  key: string;
};

export type selectType = {
  value: string;
  option: string;
  complement?: string;
};

export type loadType = {
  name: string;
  route: string;
};

enum actionEnum {
  LOAD = "LOAD",
  RAW = "RAW",
  FUNC = "FUNC",
  SHOW = "SHOW",
}

export type relationshipType = {
  master?: string[];
  slave?: string[];
  action: actionEnum;
  route?: string;
};

export type functionType = {
  apiroute: string;
  route: string;
  canUpdate?: boolean;
  value?: string;
  apiIndex?: string;
  httpType?: boolean;
  aditionalData?: any
};

export type elementType = {
  type: number;
  id: string;
  content: string | selectType[];
  reactContent: Option[];
  style?: string;
  action?: actiontype[];
  disable?: boolean;
  placeholder?: string;
  title?: string;
  relationship?: relationshipType;
  value?: string | string[];
  regex?: string;
}

export type inputParents = {
  parent_id: string;
  status: boolean;
}

export type elementTypeArray = {
  element: elementType[];
};

export type tableButton = {
  color: string;
  size: string;
  title: string;
  icon?: string;
  route: string;
  type: number;
};

export interface TableProps {
  title: string;
  headers: headerType[];
  elements?: elementType[][];
  endButtons?: tableButton[];
  topButtons?: tableButton[];
  setElements?: Dispatch<SetStateAction<elementType[][] | undefined>>;
  pagination?: paginationType
}
export type paginationType = {
  last: number;
  page: number,
  setPage: Dispatch<SetStateAction<number>>
  searchRef: boolean,
  searchTrigger: Dispatch<SetStateAction<boolean>>
}

export interface LoadingProps {
  style: string;
}

export type actiontype = {
  type?: number;
  title?: string;
  view?: string;
  style: string;
  icon?: string;
  func: functionType;
  disable?: boolean;
  id?: string;
  trigger?: string | number
  content?: string | selectType[];
  changeContent?: changeValueType
  placeholder?: string;
};

export type fetchRoutesType = {
  get: string;
  post?: string;
};
export interface createAndViewProps {
  title: string;
  fileTitle?: string;
  formTitle?: string;
  fetchRoutes: fetchRoutesType;
  buttons?: tableButton[];
  intoModal?: boolean;
  close: () => void;
  actionPostSubmit?: () => undefined|void;
}

export type dataCapsuleType = {
  [key: string]: string | string[] | undefined | selectType[];
};

export type Option = {
  value: string;
  label: string;
};

export type options = {
  element: Option[];
};

export type recordUploadType = {
  planification: string;
  records: recordsType[];
};

export type recordsType = {
  grade_id: string;
  academic_record_grade_id: string;
};

export type enrollmentActType = {
  period_code: string;
  planification_id: string;
  academic_record_id: string;
};

export type changeValueType = {
  id?: string,
  status_id?: string
}

export interface filtersProps {
  filterElements: filterElement[];
  setFilters: Dispatch<SetStateAction<valuesToSend[]>> | Dispatch<SetStateAction<valueFilters[]>> ;
  searchTrigger: Dispatch<SetStateAction<boolean>>;
  searchRef: boolean;
}

export type filterElement = {
  value: string;
  unique_id: string;
  skeletonElement: skeletonElement;
  type: filterTypes;
  fetch?: fetchFilter;
};

type skeletonElement = {
  label: string;
  size: string;
  placeholder?: string;
  style?: string;
  valueFilters?: valueFilters[];
};

enum filterTypes {
  SEARCH = 1,
  SELECT = 2,
}
type fetchFilter = {
  api: string;
  data: string;
};

export type valuesToSend = {
  value: string;
  unique_id: string;
};

export type filterToSend = {
  [key: string]: string | undefined | null
}

export type valueFilters = {
  value: string;
  label: string;
  default?: boolean;
};

export type inputIfExistProp = {
  title: string;
  route: string;
  value: string;
  selected: boolean;
  setSelected: (selected: boolean) => void;
  handleChange: (e: Event) => undefined;
  className: string;
};

export type dividerProps = {
  className: string;
};

type sidebarElementsBase = {
  name: string;
  permission?: string;
}

export type group = {
  route: string;
  title: string;
  icon: string;
  permission: string;
}

export type sidebarElements = sidebarElementsBase & ({
  route: string;
  group: never;
} | {
  route: never;
  group: group[]
})