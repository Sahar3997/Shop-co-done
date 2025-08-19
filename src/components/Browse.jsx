function Browse() {
  return (
    <div className="mx-20 mb-28">
       
      <div className="grid grid-cols-3 py-4 gap-4 h-[740px] w-[1239px] px-20 bg-grayy mx-auto rounded-sm ">
         <div className="flex justify-center py-8 col-span-3 ">
        <h1 className="font-bold ">BROWSE BY DRESS STYLE</h1>
        </div>

        <div className="  col-span-1 rounded-md mb-4">
          <img
            src="../../public/assets/frame1.png"
            alt=""
            className="h-[239px] w-[407px] rounded-md"
          />
        </div>
        <div className="col-span-2 relative mb-4 ">
            <p className=" absolute left-7 top-4 font-satoshi text-[36px] font-bold">
              Formal
            </p>
          <img
            src="../../public/assets/frame2.png"
            alt=""
            className=" h-[239px] w-[684px] rounded-md"
          />
        </div>
        <div className=" relative col-span-2 mb-12 ml-4">
            <p className=" absolute left-7 top-4 font-satoshi text-[36px] font-bold ">Party</p>
          <img
            src="../../public/assets/frame3.png"
            alt=""
            className=" h-[239px]  w-[684px] rounded-md"
          />
        </div>
        <div className="col-span-1 relative  mb-28 mr-10">
            <p className=" absolute left-7 top-4 font-satoshi text-[36px] font-bold">Gym</p>
          <img
            src="../../public/assets/frame4.png"
            alt=""
            className="h-[239px] w-[407px] rounded-md "
          />
        </div>
      </div>
    </div>
  );
}

export default Browse;