import searchIcon from '../../assets/icons/search_icon.svg';

interface SearchbarComponentProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

function SearchbarComponent({
  value,
  onChange,
  placeholder = 'Search...',
}: SearchbarComponentProps) {
  return (
    <div className="w-full h-[50px] mb-[44px] mt-[30px]">
      <div className="flex items-center h-full border-b-[1px] border-[#2C2C2C] ">
        <img src={searchIcon} alt="" className="w-[18px] h-[18px] ml-[8px] mr-[8px]" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="flex-1 h-full px-4 text-[16px] font-[400] border-none outline-none"
        />
      </div>
    </div>
  );
}

export default SearchbarComponent;
