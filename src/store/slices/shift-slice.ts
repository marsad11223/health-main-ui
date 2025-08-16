// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { addDays, subDays, parseISO, formatISO } from 'date-fns';

// export type ShiftViewType = 'daily' | 'weekly' | 'monthly';

// interface ShiftHeaderState {
//     currentView: ShiftViewType;
//     currentDate: string; // Store date as an ISO string
//     shiftQuery: string;
// }

// const initialState: ShiftHeaderState = {
//     currentView: 'weekly',
//     currentDate: formatISO(new Date()),
//     shiftQuery: '',
// };

// export const shiftSlice = createSlice({
//     name: 'shiftSlice',
//     initialState,
//     reducers: {
//         shiftSetView(state, action: PayloadAction<ShiftViewType>) {
//             state.currentView = action.payload;
//         },
//         shiftGoToToday(state) {
//             state.currentDate = formatISO(new Date());
//         },
//         shiftSetCurrentDate(state, action: PayloadAction<string>) {
//             state.currentDate = formatISO(action.payload);
//         },
//         shiftGoToPrevious(state) {
//             const date = parseISO(state.currentDate);
//             state.currentDate = formatISO(
//                 state.currentView === 'daily'
//                     ? subDays(date, 1)
//                     : state.currentView === 'weekly'
//                       ? subDays(date, 7)
//                       : subDays(date, 30),
//             );
//         },
//         shiftGoToNext(state) {
//             const date = parseISO(state.currentDate);
//             state.currentDate = formatISO(
//                 state.currentView === 'daily'
//                     ? addDays(date, 1)
//                     : state.currentView === 'weekly'
//                       ? addDays(date, 7)
//                       : addDays(date, 30),
//             );
//         },
//         shiftSetSearchQuery(state, action: PayloadAction<string>) {
//             state.shiftQuery = action.payload;
//         },
//     },
// });

// export const {
//     shiftSetCurrentDate,
//     shiftSetView,
//     shiftGoToNext,
//     shiftGoToPrevious,
//     shiftGoToToday,
//     shiftSetSearchQuery,
// } = shiftSlice.actions;

// export default shiftSlice.reducer;
