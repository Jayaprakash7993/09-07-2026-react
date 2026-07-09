import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

let B = () => {
  let { setLanguage } = useContext(LanguageContext);

  return (
    <select
      onChange={(e) => setLanguage(e.target.value)}
    >
      <option value="English">English</option>
      <option value="Telugu">Telugu</option>
      <option value="Hindi">Hindi</option>
    </select>
  );
};

export default B