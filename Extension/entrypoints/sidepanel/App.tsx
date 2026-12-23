import Chat from "./components/Chat";
import Header from "./components/Header";
import { AppProvider } from "./provider/AppProvider";

function App() {
  return (
    <>
      <AppProvider>
        <Header />
        <Chat />
      </AppProvider>
    </>
  );
}

export default App;
