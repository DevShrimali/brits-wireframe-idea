import { createBrowserRouter, Outlet } from "react-router";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

// Layout Component
const AppLayout = () => {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
        <Outlet />
        <Toaster position="top-center" expand={false} richColors />
      </div>
    </ThemeProvider>
  );
};

// Flow 01: Entry
import Splash from "./screens/flow-01-entry/01-Splash";
import Onboarding from "./screens/flow-01-entry/02-Onboarding";
import Login from "./screens/flow-01-entry/03-Login";
import GuestEntry from "./screens/flow-01-entry/04-GuestEntry";
import ProfileSetup from "./screens/flow-01-entry/05-ProfileSetup";
import InterestSelection from "./screens/flow-01-entry/06-InterestSelection";
import DeviceVerification from "./screens/flow-01-entry/07-DeviceVerification";

// Flow 02: Home
import HomeFeed from "./screens/flow-02-home/08-HomeFeed";
import LocationSelector from "./screens/flow-02-home/09-LocationSelector";
import FeaturedEvents from "./screens/flow-02-home/10-FeaturedEvents";
import TrendingEvents from "./screens/flow-02-home/11-TrendingEvents";
import CategoryBrowse from "./screens/flow-02-home/12-CategoryBrowse";
import Profile from "./screens/flow-02-home/13-Profile";

// Flow 03: Discovery
import EventList from "./screens/flow-03-discovery/13-EventList";
import EventDetail from "./screens/flow-03-discovery/14-EventDetail";
import ArtistInfo from "./screens/flow-03-discovery/15-ArtistInfo";
import VenueInfo from "./screens/flow-03-discovery/16-VenueInfo";
import PosterMedia from "./screens/flow-03-discovery/17-PosterMedia";

// Flow 04: Booking
import TicketTypeSelection from "./screens/flow-04-booking/18-TicketTypeSelection";
import SeatAssignment from "./screens/flow-04-booking/19-SeatAssignment";
import OrderSummary from "./screens/flow-04-booking/20-OrderSummary";
import Checkout from "./screens/flow-04-booking/21-Checkout";

// Flow 05: Payment
import PaymentMethodSelection from "./screens/flow-05-payment/22-PaymentMethodSelection";
import CardEntry from "./screens/flow-05-payment/23-CardEntry";
import ApplePaySheet from "./screens/flow-05-payment/24-ApplePaySheet";
import PaymentResult from "./screens/flow-05-payment/25-PaymentResult";

// Flow 06: Post-Purchase
import QRTicket from "./screens/flow-06-post-purchase/26-QRTicket";
import PDFTicket from "./screens/flow-06-post-purchase/27-PDFTicket";
import BookingHistory from "./screens/flow-06-post-purchase/28-BookingHistory";
import Reviews from "./screens/flow-06-post-purchase/29-Reviews";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Splash /> },
      { path: "onboarding", element: <Onboarding /> },
      { path: "login", element: <Login /> },
      { path: "guest-entry", element: <GuestEntry /> },
      { path: "profile-setup", element: <ProfileSetup /> },
      { path: "interests", element: <InterestSelection /> },
      { path: "verify-device", element: <DeviceVerification /> },
      
      { path: "home", element: <HomeFeed /> },
      { path: "location", element: <LocationSelector /> },
      { path: "featured", element: <FeaturedEvents /> },
      { path: "trending", element: <TrendingEvents /> },
      { path: "category/:id", element: <CategoryBrowse /> },
      { path: "profile", element: <Profile /> },
      
      { path: "events", element: <EventList /> },
      { path: "event/:id", element: <EventDetail /> },
      { path: "artist/:id", element: <ArtistInfo /> },
      { path: "venue/:id", element: <VenueInfo /> },
      { path: "media/:id", element: <PosterMedia /> },
      
      { path: "booking/tickets/:id", element: <TicketTypeSelection /> },
      { path: "booking/seats", element: <SeatAssignment /> },
      { path: "booking/summary", element: <OrderSummary /> },
      { path: "booking/checkout", element: <Checkout /> },
      
      { path: "payment/method", element: <PaymentMethodSelection /> },
      { path: "payment/card", element: <CardEntry /> },
      { path: "payment/apple-pay", element: <ApplePaySheet /> },
      { path: "payment/result", element: <PaymentResult /> },
      
      { path: "ticket/:id", element: <QRTicket /> },
      { path: "ticket/:id/pdf", element: <PDFTicket /> },
      { path: "history", element: <BookingHistory /> },
      { path: "reviews/:id", element: <Reviews /> },
    ],
  },
]);
