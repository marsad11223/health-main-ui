// import { Button } from '@/components/ui/button';
// import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
// import {
//     addDays,
//     format,
//     formatISO,
//     getYear,
//     isToday,
//     parseISO,
//     subDays,
// } from 'date-fns';
// import {
//     Popover,
//     PopoverContent,
//     PopoverTrigger,
// } from '@/components/ui/popover';
// import { Calendar } from '@/components/ui/calendar';
// import { cn } from '@/lib/utils';
// import { SearchInput } from '@/components/common/search-input';

// export function ShiftHeader({
//     setCurrentView,
//     currentView,
//     currentDate,
//     setCurrentDate,
// }: any) {
//     const shiftGoToPrevious = () => {
//         const date = parseISO(currentDate);
//         const cdate = formatISO(
//             currentView === 'daily'
//                 ? subDays(date, 1)
//                 : currentView === 'weekly'
//                   ? subDays(date, 7)
//                   : subDays(date, 30),
//         );
//         setCurrentDate(cdate);
//     };

//     const shiftGoToNext = () => {
//         const date = parseISO(currentDate);
//         const cDate = formatISO(
//             currentView === 'daily'
//                 ? addDays(date, 1)
//                 : currentView === 'weekly'
//                   ? addDays(date, 7)
//                   : addDays(date, 30),
//         );
//         setCurrentDate(cDate);
//     };

//     return (
//         <header className="relative z-20 grid grid-cols-4 gap-2 rounded-t-md border-b border-gray-200 bg-white p-4 drop-shadow-sm sm:col-span-2 md:flex md:flex-row md:items-center md:gap-4">
//             <Button
//                 variant={'outline'}
//                 onClick={() => setCurrentDate(formatISO(new Date()))}
//                 className="col-span-1 text-sm"
//                 size={'sm'}
//             >
//                 Today
//             </Button>

//             <div className="col-span-3 flex items-center sm:col-span-2 sm:columns-2 md:items-stretch">
//                 <Button
//                     type="button"
//                     size={'sm'}
//                     variant={'ghost'}
//                     onClick={() => shiftGoToPrevious()}
//                     className="w-9 rounded-xl border-0 bg-white text-gray-400 shadow-none hover:text-gray-500 focus:relative md:hover:bg-gray-50"
//                 >
//                     <span className="sr-only">Previous</span>
//                     <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
//                 </Button>
//                 <Popover>
//                     <PopoverTrigger asChild>
//                         <Button type="button" size={'sm'} variant={'ghost'}>
//                             <span className="flex gap-2">
//                                 <span className="hidden md:block">
//                                     {format(currentDate, 'MMMM')}
//                                 </span>
//                                 <span className="md:hidden">
//                                     {format(currentDate, 'MMM')}
//                                 </span>
//                                 {!isToday(new Date(currentDate)) && (
//                                     <span>{format(currentDate, 'dd')}</span>
//                                 )}
//                                 <span>{getYear(currentDate)}</span>
//                             </span>
//                         </Button>
//                     </PopoverTrigger>
//                     <PopoverContent className="w-auto p-0" align="start">
//                         <Calendar
//                             mode="single"
//                             // selected={parseISO(currentDate)}
//                             onSelect={(date) =>
//                                 setCurrentDate(formatISO(date!))
//                             }
//                             autoFocus
//                         />
//                     </PopoverContent>
//                 </Popover>

//                 <Button
//                     type="button"
//                     size={'sm'}
//                     variant={'ghost'}
//                     onClick={() => shiftGoToNext()}
//                     className="w-9 rounded-xl border-0 bg-white text-gray-400 shadow-none hover:text-gray-500 focus:relative md:hover:bg-gray-50"
//                 >
//                     <span className="sr-only">Next</span>
//                     <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
//                 </Button>
//             </div>
//             <span className="relative z-0 col-span-full grid h-9 grid-cols-3 overflow-hidden rounded-lg border shadow-sm sm:col-span-2">
//                 {['daily', 'weekly', 'monthly'].map((view, index) => (
//                     <button
//                         key={view}
//                         type="button"
//                         onClick={() => setCurrentView(view)}
//                         className={cn(
//                             'px-4 capitalize duration-200',
//                             {
//                                 'border-l': index > 0,
//                             },
//                             {
//                                 'bg-gray-100 text-gray-900':
//                                     currentView === view,
//                             },
//                         )}
//                     >
//                         {view}
//                     </button>
//                 ))}
//             </span>
//             <div className="col-span-full grid h-9 grid-cols-1 sm:col-span-2">
//                 <SearchInput
//                     className="!h-full bg-white"
//                     placeholder="Search"
//                 />
//             </div>
//         </header>
//     );
// }
