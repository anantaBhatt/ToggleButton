import * as React from "react";
import ToggleButton from "./components/ToggleButton";
import { ThemeContext } from "./components/Themecontext";


function App() {
  //Languages array to be passed to the context provider
  const languages = ["REACT", "JAVA", "HTML"];
  return (
    <div>
      <h1>Toggle Button</h1>
      {/*sharing the list of languages array using context provider*/}
      <ThemeContext.Provider value={languages}>
        <ToggleButton />
      </ThemeContext.Provider>
    </div>
  );
}

export default App;
