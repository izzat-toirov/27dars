import { memo } from 'react';
import User from './components/user/User';

const App = () => {
  return (
    <div className="App">
      <h2>
        <User/>
      </h2>
    </div>
  );
};

export default memo(App);