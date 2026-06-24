import { useNavigate } from 'react-router-dom';
import backIcon from '../../assets/icons/back_icon.svg';
import notificationIcon from '../../assets/icons/notification_icon.svg';

interface TopbarComponentProps {
  title?: string;
}

function TopbarComponent({ title }: TopbarComponentProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    // Si hay historial dentro de la app, regresa; si no, va al inicio (sin salir de la web)
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/', { replace: true });
    }
  };

  return (
    <header className="w-full h-[56px] ">
      <div className="flex items-center h-full">
        <button type="button" onClick={handleBack} aria-label="Regresar" className="flex justify-start items-center w-[56px] h-[56px] shrink-0 cursor-pointer hover:opacity-50">
          <img src={backIcon} alt="" className="w-[10px] h-[18px] ml-[6px]" />
        </button>

        <h1 className="flex-1 text-center text-[20px] font-[800]">{title}</h1>

        <button type="button" aria-label="Notificaciones" className="flex justify-end items-center w-[56px] h-[56px] shrink-0 cursor-pointer hover:opacity-50">
          <img src={notificationIcon} alt="" className="w-[24px] h-[26px] ml-[6px]" />
        </button>
      </div>
    </header>
  );
}

export default TopbarComponent;
