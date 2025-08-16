// filtersSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DataFilterOption } from '@/components/common/data-filter-modal';
import { newFilterOptions } from '@/lib/filters';

interface FiltersState {
    allFilters: Record<string, DataFilterOption<any>[]>;
    activeKey: string | null;
    activeFilters: DataFilterOption<any>[];
}

const initialState: FiltersState = {
    allFilters: newFilterOptions,
    activeKey: null,
    activeFilters: [],
};

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setActiveFilterKey(state, action: PayloadAction<string>) {
            state.activeKey = action.payload;
            state.activeFilters = state.allFilters[action.payload] ?? [];
        },
        clearActiveFilters(state) {
            state.activeKey = null;
            state.activeFilters = [];
        },
        // used once
        setFilterOptions: (
            state,
            action: PayloadAction<{
                key: string;
                options: { label: string; value: string }[];
            }>,
        ) => {
            const target = state.activeFilters.find(
                (f) => f.key === action.payload.key,
            );
            if (target) {
                target.options = action.payload.options;
            }
        },
    },
});

export const { setActiveFilterKey, setFilterOptions, clearActiveFilters } =
    filtersSlice.actions;
export default filtersSlice.reducer;

// options API fetch - at component level
// Example usage in a component:
// make an API call to fetch options and then dispatch the action
// dispatch(
//     setFilterOptions({
//         key: 'workflowStatus',
//         options: [], // options fetch from the API
//     }),
// );
