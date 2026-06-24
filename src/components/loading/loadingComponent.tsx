import logo from "../../assets/brand/logo.svg";

interface LoadingComponentProps {
  size?: number;
  className?: string;
}

function LoadingComponent({ size = 48, className = "" }: LoadingComponentProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-[24px] ${className}`}>
      <img src={logo} alt="Logo" className="w-[140px]" />

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        fill="currentColor"
        viewBox="0 0 16 16"
        className="animate-spin text-brand"
        role="status"
        aria-label="Cargando"
      >
        <path
          fillRule="evenodd"
          d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
        />
        <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
      </svg>
    </div>
  );
}

export default LoadingComponent;
