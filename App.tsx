import {NativeRouter, Route, Routes} from 'react-router-native';
import SwiperComponent from './src/pages/Swipe/Main';

const App = () => {
  return (
    <NativeRouter>
      <Routes>
        <Route path={'/'} element={<SwiperComponent />} />
      </Routes>
    </NativeRouter>
  );
};

export default App;
