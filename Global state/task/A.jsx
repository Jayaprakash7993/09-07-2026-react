import { createContext, useState } from "react";
import B from "./B";
import C from "./C";

export let LanguageContext = createContext();

export let LanguageProvider = ({ children }) => {
  let [language, setLanguage] = useState("English");

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage }}
    >
      {children}
      <B/>
      <C/>
    </LanguageContext.Provider>
  );
};
export default A
