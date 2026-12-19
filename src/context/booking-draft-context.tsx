import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';

export type BookingDetails = {
  guestName: string;
  contact: string;
  date: string;
  time: string;
  partySize: number;
};

export type PreOrderItem = {
  menuItemId: string;
  quantity: number;
  unitPriceUzs: number;
};

export type Booking = {
  id: string;
  guestName: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  preOrderItems: PreOrderItem[];
  createdAt: string;
};

type BookingDraftContextValue = {
  bookingDetails: BookingDetails | null;
  preOrderItems: PreOrderItem[];
  confirmedBooking: Booking | null;
  setBookingDetails: (details: BookingDetails) => void;
  setPreOrderItems: Dispatch<SetStateAction<PreOrderItem[]>>;
  setConfirmedBooking: (booking: Booking | null) => void;
};

const BookingDraftContext = createContext<BookingDraftContextValue | null>(null);

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [preOrderItems, setPreOrderItems] = useState<PreOrderItem[]>([]);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  return (
    <BookingDraftContext.Provider
      value={{
        bookingDetails,
        preOrderItems,
        confirmedBooking,
        setBookingDetails,
        setPreOrderItems,
        setConfirmedBooking,
      }}>
      {children}
    </BookingDraftContext.Provider>
  );
}

export function useBookingDraft() {
  const context = useContext(BookingDraftContext);
  if (!context) {
    throw new Error('useBookingDraft must be used inside BookingDraftProvider.');
  }
  return context;
}
