export interface TableState {
  searchQuery: string;
  currentPage: number;
  pageSize: number;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  setPageSize: (size: number) => void;
  resetPagination: () => void;
}
