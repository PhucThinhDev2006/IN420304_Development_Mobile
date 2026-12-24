import { FavoritesProvider } from "./context/FavoritesContext";
import HomeScreen from "./screens/HomeScreen";

export default function App() {
  return (
    <FavoritesProvider>
      <HomeScreen/>
    </FavoritesProvider>
  );
}