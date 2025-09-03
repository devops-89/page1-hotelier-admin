import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import UpcomingBooking from "./pages/UpcomingBooking.jsx";
import CompleteBooking from "./pages/CompleteBooking.jsx";
import CancelledBooking from "./pages/CancelledBooking.jsx";
import AddHotel from "./components/hotel-management/AddHotel.jsx";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";
import AllHotel from "./pages/AllHotel.jsx";
import AddRoom from "./components/room-management/AddRoom.jsx";
import InventoryPage from "./pages/InventoryPage.jsx";
import Profile from "./pages/Profile.jsx";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/dashboard/profile",
      element: <Profile />,
    },
    {
      path: "/dashboard",
      element: (
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "/dashboard/",
          element: <Dashboard />,
        },
        {
          path: "/dashboard/booking/upcoming",
          element: <UpcomingBooking />,
        },
        {
          path: "/dashboard/booking/complete",
          element: <CompleteBooking />,
        },
        {
          path: "/dashboard/booking/cancelled",
          element: <CancelledBooking />,
        },
        {
          path: "/dashboard/hotel/allhotels",
          element: <AllHotel />,
        },
        {
          path: "/dashboard/hotel/add-hotel",
          element: <AddHotel />,
        },
        {
          path: "/dashboard/room/add-room",
          element: <AddRoom />,
        },
        {
          path: "/dashboard/hotel/:hotelId/inventory",
          element: <InventoryPage />,
        },
      ],
    },

    {
      path: "*",
      element: <NotFound />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
