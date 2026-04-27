import "./Button.Component.css";

const DefaultButtons = ({ buttonText, onClick, className }) => {
  return (
    <button
      className={`default-button ${className}`}
      onClick={onClick}
    >
      {buttonText}
    </button>
  );
};

export default DefaultButtons;
