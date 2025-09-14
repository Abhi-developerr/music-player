import MusicPlayer from "./components/MusicPlayer";
import TrackProvider from './context/TrackContext'

function App() {
  return (
    <div className="App">
      <TrackProvider>
        <MusicPlayer />
      </TrackProvider>
    </div>
  );
}

export default App;
