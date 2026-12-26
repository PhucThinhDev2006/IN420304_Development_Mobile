import { NavigationContainer } from "@react-navigation/native";
import { BookingsProvider } from "./context/BookingsContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { ToasrProvider } from "./context/ToastContext";
import AppNavigator from './navigation/AppNavigator'

export default function App() {
  return (
    <FavoritesProvider>
      <BookingsProvider>
        <ToasrProvider>
          <NavigationContainer>
            <AppNavigator/>
          </NavigationContainer>
        </ToasrProvider>
      </BookingsProvider>
    </FavoritesProvider>
  );
}