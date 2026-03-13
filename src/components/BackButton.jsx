import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const BackButton = ({darkMode}) => {
    const navigate = useNavigate();
  return (
    <div
  className={
    darkMode
      ? "bg-[hsl(207,26%,17%)] p-5 w-full h-full lg:px-60 lg:py-10"
      : "bg-[hsl(0,0%,98%)] p-5 w-full h-full lg:px-60 lg:py-10 shadow-sm"
  }
>
    <button onClick={() => navigate(-1)} className={
  darkMode
    ? "flex items-center gap-2 p-2 rounded bg-[hsl(209,23%,22%)] text-white w-30 justify-center"
    : "flex items-center gap-2 p-2 rounded bg-white text-black w-30 justify-center"
}>
      <FontAwesomeIcon icon={faArrowLeft} className={darkMode ? "text-white" : "text-black"} />
      Back
    </button>
    </div>
  );
};

export default BackButton;