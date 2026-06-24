import searchIcon from '../../assets/icons/search_icon.svg';

function SearchbarComponent() {
  return (
    <div className="w-full h-[50px] mb-[44px] mt-[30px]">
      <div className="flex items-center h-full border-b-[1px] border-[#2C2C2C] ">
        <img src={searchIcon} alt="" className="w-[18px] h-[18px] ml-[8px] mr-[8px]" />
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 h-full px-4 text-[16px] font-[400] border-none outline-none"
        />
      </div>
    </div>
  );
}

export default SearchbarComponent;