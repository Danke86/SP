import ChatComposer from './components/ChatComposer';
import ChatHistory from './components/ChatHistory';
import Header from './components/Header';
import PageContext from './components/PageContext';

function App() {
  return (
    <>
      <Header />
      <ChatHistory />
      <PageContext />
      <ChatComposer />
    </>
  );
}

export default App;
