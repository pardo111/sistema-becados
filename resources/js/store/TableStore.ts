import { create } from 'zustand';
import type { TableState } from "@/types/TableState";

export const useDataTableStore = create<TableState>((set: any) => ({
    searchQuery: '',
    currentPage: 1,
    pageSize: 5,
    setSearchQuery: (query) => set({ searchQuery: query, currentPage: 1 }),
    setCurrentPage: (page) => set({ currentPage: page }),
    setPageSize: (size) => set({ pageSize: size, currentPage: 1 }),
    resetPagination: () => set({ currentPage: 1, searchQuery: '' }),
}));
