import { useNavigate } from "react-router-dom";
import DefaultButtons from "../Buttons/Button.Component";

const Navigator = ({ toEndPoint, label, buttonClass }) => {
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate(toEndPoint);
  };

  return (
    <DefaultButtons
      buttonText={label}
      className={buttonClass}
      onClick={handleNavigation}
    />
  );
};

export default Navigator;
