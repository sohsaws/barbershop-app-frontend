import styles from './styles/SlotBanner.module.css';
import { SlotTime, SlotDate } from "../../entities/provision";
import { BottomSheet } from "../../shared/ui/BottomSheet/BottomSheet";
import { provisionService } from "../../entities/provision/api/provisionApi";
import { useState, useEffect } from "react";
import BookNowButton from "../../shared/ui/Buttons/home-button";
import ListScroll from "../../shared/ui/ListScroll/ListScroll";
import { ChevronLeft, ChevronRight, CalendarX } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import DefaultError from "../../shared/ui/DefaultError/DefaultError";

type SlotItem = {
    id: number;
    time: string;
    startTime: string;
};

type GroupedSlots = Record<string, Record<string, SlotItem[]>>;

function SlotBanner({
                        onClose,
                        provisionId
                    }: {
    onClose: () => void
    provisionId: number
}) {
    const queryClient = useQueryClient();

    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedSlot, setSelectedSlot] = useState<SlotItem | null>(null);
    const [currentDate, setCurrentDate] = useState(new Date());

    const { data: provision, isLoading, error } = useQuery({
        queryKey: ['provisions', 'free', provisionId],
        queryFn: () => provisionService.getById(provisionId),
        staleTime: 2000,
        gcTime: 20000
    });

    const bookMutation = useMutation({
        mutationFn: (slotId: number) => provisionService.bookProvisionSlot({ slotId }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['provisions', 'free', provisionId] });
            onClose();
        },
    });

    const freeSlots = provision?.provisionSlots.filter((slot) => slot.available) ?? [];

    const groupedSlots: GroupedSlots = {};

    freeSlots.forEach((slot) => {
        const dateObject = new Date(slot.startTime);
        if (Number.isNaN(dateObject.getTime())) return;

        const date = dateObject.toLocaleString("en", { month: "long", year: "numeric" });
        const day = dateObject.toLocaleString("en", { weekday: "short", day: "numeric" }).replace(',', '');

        if (!groupedSlots[date]) groupedSlots[date] = {};
        if (!groupedSlots[date][day]) groupedSlots[date][day] = [];

        groupedSlots[date][day].push({
            id: slot.id,
            startTime: slot.startTime,
            time: dateObject.toLocaleString("en-GB", {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }),
        });
    });

    const prevMonth = () => {
        setCurrentDate((current) => new Date(current.getFullYear(), current.getMonth() - 1));
        setSelectedDate(null);
        setSelectedSlot(null);
    };

    const nextMonth = () => {
        setCurrentDate((current) => new Date(current.getFullYear(), current.getMonth() + 1));
        setSelectedDate(null);
        setSelectedSlot(null);
    };

    const currentMonth = currentDate.toLocaleString("en", { month: "long", year: "numeric" });
    const currentSlots = groupedSlots[currentMonth] ?? {};
    const currentDays = Object.keys(currentSlots);
    const selectedTimes = selectedDate ? currentSlots[selectedDate] ?? [] : [];

    useEffect(() => {
        if (currentDays.length === 0) {
            setSelectedDate(null);
            setSelectedSlot(null);
            return;
        }

        if (!selectedDate || !currentDays.includes(selectedDate)) {
            setSelectedDate(currentDays[0]);
            setSelectedSlot(null);
        }
    }, [currentDays, selectedDate]);

    return (
        <BottomSheet onClose={onClose}>
            <div className={styles.content}>
                <h2 className={styles.title}>Date & Time</h2>

                {isLoading && (
                    <p className={styles.loading}>Loading slots...</p>
                )}

                {error && (
                    <DefaultError text="Failed to load slots" />
                )}

                {!isLoading && !error && (
                    <>
                        {freeSlots.length === 0 ? (
                            <div className={styles.emptyState}>
                                <CalendarX size={80} className={styles.emptyIcon} />
                                <p className={styles.emptyTitle}>No slots available</p>
                                <p className={styles.emptyText}>
                                    There are no free slots for booking right now. Please check back later.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className={styles.monthPicker}>
                                    <button onClick={prevMonth} className={styles.monthButton}>
                                        <ChevronLeft size={20} />
                                    </button>

                                    <span className={styles.monthTitle}>{currentMonth}</span>

                                    <button onClick={nextMonth} className={styles.monthButton}>
                                        <ChevronRight size={20} />
                                    </button>
                                </div>

                                {currentDays.length === 0 ? (
                                    <div className={styles.emptyState}>
                                        <CalendarX size={40} className={styles.emptyIcon} />
                                        <p className={styles.emptyTitle}>No slots available</p>
                                        <p className={styles.emptyText}>
                                            There are no free slots for this month.
                                        </p>
                                    </div>
                                ) : (
                                    <div className={styles.jeskaContainer}>
                                        <div className={styles.scrollArea}>
                                            <div>
                                                <p className={styles.fieldLabel}>Date</p>
                                                <ListScroll gap={12}>
                                                    {currentDays.map((dateSlot) => {
                                                        const day = dateSlot?.split(' ')[0];
                                                        const weekday = dateSlot?.split(' ')[1];

                                                        return (
                                                            <SlotDate
                                                                key={dateSlot}
                                                                slotDate={{
                                                                    label: day,
                                                                    sublabel: weekday,
                                                                    isSelected: selectedDate === dateSlot,
                                                                    onSelect: () => {
                                                                        setSelectedDate(dateSlot);
                                                                        setSelectedSlot(null);
                                                                    },
                                                                }}
                                                            />
                                                        );
                                                    })}
                                                </ListScroll>
                                            </div>

                                            {selectedDate && (
                                                <div>
                                                    <p className={styles.fieldLabel}>Time</p>
                                                    <div className={styles.timeScroll}>
                                                        <div className={styles.times}>
                                                            {selectedTimes.length === 0 ? (
                                                                <p className={styles.emptyText}>
                                                                    No times left for this date.
                                                                </p>
                                                            ) : (
                                                                selectedTimes.map((slot) => (
                                                                    <SlotTime
                                                                        key={slot.id}
                                                                        slotTime={{
                                                                            label: slot.time,
                                                                            isSelected: selectedSlot?.id === slot.id,
                                                                            onSelect: () => setSelectedSlot(slot),
                                                                        }}
                                                                    />
                                                                ))
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {bookMutation.error && (
                                            <DefaultError text="Failed to book slot" />
                                        )}

                                        <div className={styles.bookButtonContainer}>
                                            <BookNowButton
                                                height={50}
                                                text={bookMutation.isPending ? "BOOKING..." : "BOOK"}
                                                disabled={!selectedSlot || bookMutation.isPending}
                                                onClick={() => {
                                                    if (!selectedSlot) return;
                                                    bookMutation.mutate(selectedSlot.id);
                                                }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </>
                )}
            </div>
        </BottomSheet>
    );
}

export default SlotBanner;