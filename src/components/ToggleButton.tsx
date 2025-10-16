import * as React from "react";
import { ThemeContext } from "./Themecontext";

function ToggleButton() {
    //Getting the value from context
  const languages = React.useContext(ThemeContext);
    //Keep track of the index of the language
  const [index, setIndex] = React.useState(0);

  const handleClick = () => {
    if(languages.length-1=== index){
      setIndex(0);
      return;
    }
    setIndex(index + 1 );
  };

  return (
    <>
        <button onClick={handleClick}>{languages[index]}</button>
   </>
  );
}

export default ToggleButton;