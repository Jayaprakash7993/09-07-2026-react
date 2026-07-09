import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

let C = () => {
let { language } = useContext(LanguageContext);

  let messages = {
    English: "Welcome",
    Telugu: "swagat",
    Hindi: "Swagathei"
  };

  return <h2>{messages[language]}</h2>;
};

export default C