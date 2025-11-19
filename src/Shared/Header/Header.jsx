// import React from 'react'

// const Header = () => {
//   return (
//     <section
//       className="bg-white  text-black font-semibold 
//         flex justify-center gap-10 py-2 text-sm shadow-md shadow-amber-400 shadow-b-lg relative z-10"
//     >
//       <a href="#">Books & More</a>
//       <a href="#">Mobiles & Tablets</a>
//       <a href="#">TVs & Electronics</a>
//       <a href="#">Laptop & Accessories</a>
//       <a href="#">Computer & Peripherals</a>
//       <a href="#">Smart Technology</a>
//       <a href="#">Mobile Accessories</a>
//     </section>
//   );
// }

// export default Header


import React, { useState } from "react";

const Header = () => {
  const [openBooks, setOpenBooks] = useState(false);
  const [openMobiles, setOpenMobiles] = useState(false);
    const [openTv, setOpenTv] = useState(false);


  const closeAll = () => {
    setOpenBooks(false);
    setOpenMobiles(false);
     setOpenTv(false);

  };

  return (
    <>
      {/* TOP NAV */}
      <section
        className="bg-white text-black font-semibold 
        flex justify-center gap-10 py-3 text-sm shadow-md relative z-20"
      >
        <button
          onClick={() => {
            closeAll();
            setOpenBooks(true);
          }}
          className="hover:text-orange-600"
        >
          Books & More
        </button>

        <button
          onClick={() => {
            closeAll();
            setOpenMobiles(true);
          }}
          className="hover:text-orange-600"
        >
          Mobiles & Tablets
        </button>

        {/* <a href="#" className="hover:text-orange-600">
          TVs & Electronics
        </a> */}

        <button
          onClick={() => {
            closeAll();
            setOpenTv(true);
          }}
          className="hover:text-orange-600"
        >
          TVs & Electronics
        </button>

        <a href="#" className="hover:text-orange-600">
          Laptop & Accessories
        </a>
        <a href="#" className="hover:text-orange-600">
          Computer & Peripherals
        </a>
        <a href="#" className="hover:text-orange-600">
          Smart Technology
        </a>
        <a href="#" className="hover:text-orange-600">
          Mobile Accessories
        </a>
      </section>

      {/* ---------------------------------------------------------
         MEGA MENU 1 — BOOKS & MORE  
      ---------------------------------------------------------- */}
      {openBooks && (
        <div
          
          className="fixed top-[70px] inset-x-16 h-[calc(100vh-80px)] 
          bg-white z-10 px-10 py-8 overflow-auto rounded-lg shadow-lg"
        >
          <button
            onClick={closeAll}
            className="absolute top-4 right-8 text-2xl font-bold"
          >
            ✕
          </button>

          {/* Mega Menu Container */}
          <div className="grid grid-cols-6 gap-6">
            {/* COL 1 */}
            <div
              className="bg-[#ebebeb] p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]
"
            >
              <h3 className="font-bold text-orange-600 mb-2">Mobiles</h3>
              <p>Galaxy AI Phones</p>
              <p>IPhones</p>
              <p>Smart Phones</p>
              <p>Basic Phones</p>

              <h3 className="font-bold text-orange-600 mt-4 mb-2">
                Mobile Brands
              </h3>
              <p>Apple</p>
              <p>Samsung</p>
              <p>OnePlus</p>
              <p>Google</p>
              <p>Nokia</p>
              <p>Nothing</p>
              <p>Vivo</p>
              <p>Oppo</p>
              <p>Redmi</p>
              <p>Xiaomi</p>
              <p>Realme</p>
            </div>

            {/* COL 2 */}
            <div
              className="bg-white p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]
"
            >
              <h3 className="font-bold text-orange-600 mb-1">Carvaan</h3>
              <p>Carvaan</p>
              <p>Itel</p>
              <p>Tecno</p>
              <p>HMD</p>
              <p>POCO</p>

              <h3 className="font-bold text-orange-600 mt-4 mb-2">
                Mobile Accessories
              </h3>
              <p>Chargers</p>
              <p>Adapters</p>
              <p>Car Chargers</p>
              <p>Wall Chargers</p>
              <p>Wireless Chargers</p>
              <p>Cables & Connectors</p>
              <p>Headphones & Headsets</p>
              <p>Wired</p>
              <p>Wireless</p>
              <p>True Wireless</p>
              <p>Bluetooth Speakers</p>
            </div>

            {/* COL 3 */}
            <div className="bg-[#ebebeb] p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <h3 className="font-bold text-orange-600 mb-2">Cases & Covers</h3>
              <p>Powerbanks</p>
              <p>Memory Cards</p>
              <p>Mobile Holders</p>
              <p>Pendrives</p>
              <p>Screen Protectors</p>

              <h3 className="font-bold text-orange-600 mt-2 mb-2">
                Accessories Brands
              </h3>
              <p>Apple</p>
              <p>Samsung</p>
              <p>Boat</p>
              <p>Bose</p>
              <p>Marshall</p>
              <p>Sony</p>
              <p>Realme</p>
              <p>Noise</p>
              <p>Anker Soundcore</p>
              <p>Conekt</p>
            </div>

            {/* COL 4 */}
            <div
              className="bg-white p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]
"
            >
              <p>Fingers</p>
              <p>Gripp</p>
              <p>Inbase</p>
              <p>SanDisk</p>
              <p>Heiger</p>
              <p>Space</p>
              <p>Ambrane</p>
              <p>HapiPola</p>
              <p>Cool Touch</p>
              <p>Flifit</p>
              <p>New Case</p>
              <p>Smart Touch</p>
              <p>Pc</p>
              <p>JBL</p>
              <p>Lapcare</p>
              <p>Swiss Military</p>
              <p>Arrow</p>
            </div>

            {/* COL 5 */}
            <div className="bg-[#ebebeb] p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <p>RIBET</p>
              <p>Redmi</p>
              <p>Zebronics</p>
              <p>LG</p>
              <p>PowerUp</p>
              <p>Tecno</p>
              <p>Yarr</p>
              <p>Nothing</p>
              <p>Skullcandy</p>
              <p>OnePlus</p>
            </div>

            {/* COL 6 - IMAGE */}
            <div className="bg-gray-100 p-4 rounded flex items-center justify-center">
              <img
                src="https://img-prd-pim.poorvika.com/navigation/Google-Pixel-10-Pro-5G.webp"
                className="rounded-lg h-full w-full"
                alt="Google Pixel"
              />
            </div>
          </div>
        </div>
      )}

      {/* MEGA MENU 2 — MOBILES & TABLETS  */}
      {openMobiles && (
        <div
          onClick={closeAll}
          className="fixed top-[70px] inset-x-16 h-[calc(100vh-80px)] 
          bg-white z-10 px-10 py-8 overflow-auto rounded-lg shadow-lg"
        >
          <button
            onClick={closeAll}
            className="absolute top-4 right-8 text-2xl font-bold"
          >
            ✕
          </button>

          {/* Mega Menu Container */}
          <div className="grid grid-cols-6 gap-6">
            {/* COL 1 */}
            <div
              className="bg-[#ebebeb] p-6 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]
  "
            >
              <h3 className="font-bold text-orange-600 mb-2">Laptops</h3>
              <p>MacBooks</p>
              <p>MacBooks Air</p>
              <p>MacBooks Pro</p>
              <p>2 In 1 Laptops</p>
              <p>Gaming Laptops</p>
              <p>Windows Laptops</p>

              <h3 className="font-bold text-orange-600 mb-2">Laptop Brands</h3>
              <p>Apple</p>
              <p>Asus</p>
              <p>Dell</p>
              <p>HP</p>
              <p>Lenovo</p>
              <p>Acer</p>
              <p>Samsung</p>

              <h3 className="font-bold text-orange-600 mb-2">Desktop PCs</h3>
              <p>All In One PCs</p>
            </div>

            {/* COL 2 */}
            <div className="bg-white p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <p>IMac</p>
              <p>Tower PCs</p>
              <p>Mini PCs</p>
              <h3 className="font-bold text-orange-600 mb-2">
                Refurbished Laptops
              </h3>

              <h3 className="font-bold text-orange-600 mb-2">
                Computer & Laptop Accessories
              </h3>
              <p>Chargers</p>
              <p>Adapters</p>
              <p>Printers</p>
              <p>Cables</p>
              <p>Connectors</p>
              <p>External Data Storage</p>
              <p>External Hard Disks</p>
              <p>External Solid State Drives</p>
              <p>Keyboards</p>
              <p>Laptop Stands</p>
              <p>Laptop Cooling Pads</p>
              <p>Laptop Bags</p>
            </div>

            {/* COL 3 */}
            <div className="bg-[#ebebeb] p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <p>Mouse</p>
              <p>Pendrives</p>
              <p>Stylus Pens</p>
              <p>Screen Protectors</p>
              <p>Webcams</p>
              <p>Mouse Pad</p>

              <h3 className="font-bold text-orange-600 mb-2">Networking</h3>
              <p>Data Card & Dongles</p>

              <h3 className="font-bold text-orange-600 mb-2">Tabs & IPad</h3>
              <p>IPad</p>
              <p>Tabs</p>

              <h3 className="font-bold text-orange-600 mb-2">Brands</h3>
              <p>Apple</p>
              <p>Lenovo</p>
              <p>Samsung</p>

              <h3 className="font-bold text-orange-600 mb-2">
                Tabs & IPad Accessories
              </h3>
              <p>Chargers</p>
            </div>

            {/* COL 4 */}
            <div className="bg-white p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <p>Adapters</p>
              <p>Cases & Covers</p>
              <p>Screen Protectors</p>
              <p>Pencil</p>
              <p>Cables</p>
              <p>Tab Keyboards</p>

              <h3 className="font-bold text-orange-600 mb-2">
                Computer Peripherals
              </h3>
              <p>Monitors</p>
              <p>Power Supplies</p>
              <p>Cabinets</p>
              <p>Coolers</p>
              <p>Motherboards</p>
              <p>Internal Storage Devices</p>
              <p>Headphone Stands</p>
              <p>Graphics Cards</p>
              <p>Headphones</p>
              <p>Memory</p>
            </div>

            {/* COL 5 */}
            <div className="bg-[#ebebeb] p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <p>Desktop Ram</p>
              <p>Laptop Ram</p>
              <p>Processors</p>
              <p>UPS</p>
              <p>Software</p>
              <p>Office Tools</p>
              <p>Operating Software</p>
            </div>

            {/* COL 6 - IMAGE */}
            <div className="bg-[#ebebeb] p-4 rounded flex items-center justify-center">
              <img
                src="https://img-prd-pim.poorvika.com/navigation/Lenovo-LOQ-gaming-laptop-W.webp"
                className="rounded-lg h-full w-full"
                alt="Laptop"
              />
            </div>
          </div>
        </div>
      )}

      {/* MEGA MENU 3 —    TVs & Electronics  */}
      {openTv && (
        <div
          onClick={closeAll}
          className="fixed top-[70px] inset-x-16 h-[calc(100vh-80px)] 
          bg-white z-10 px-10 py-8 overflow-auto rounded-lg shadow-lg"
        >
          <button
            onClick={closeAll}
            className="absolute top-4 right-8 text-2xl font-bold"
          >
            ✕
          </button>

          {/* Mega Menu Container */}
          <div className="grid grid-cols-6 gap-6">
            {/* COL 1 */}
            <div
              className="bg-[#ebebeb] p-6 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]
  "
            >
              <h3 className="font-bold text-orange-600 mb-2">Television</h3>
              <p>8K Ultra HD TVs</p>
              <p>4K Ultra HD TVs</p>
              <p>Full HD TVs</p>
              <p>HD TVs</p>
              <p>QLED TVs</p>
              <p>OLED TVs</p>
              <p>Smart TVs</p>
              <p>Android TVs</p>

              <h3 className="font-bold text-orange-600 mb-2">TV Brands</h3>
              <p>Haier</p>
              <p>LG</p>
              <p>Mi</p>
              <p>Redmi</p>
              <p>Realme</p>
              <p>Samsung</p>
              <p>Sony</p>
            </div>

            {/* COL 2 */}
            <div className="bg-white p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <h3 className="font-bold text-orange-600 mb-2">Brands</h3>
              <p>TCL</p>
              <p>Zebronics</p>
              <p>Happyu</p>
              <p>Xiaomi</p>
              <p>Cellecor</p>

              <h3 className="font-bold text-orange-600 mb-2">TV Screen Size</h3>
              <p>28 - 32 Inch</p>
              <p>39 - 43 Inch</p>
              <p>48 - 55 Inch</p>
              <p>60 - 79 Inch</p>
              <p>80 Inch & Above</p>

              <h3 className="font-bold text-orange-600 mb-2">TV Accessories</h3>
              <p>Stabilizers</p>
              <p>Surge Protectors</p>
              <p>Cables</p>

              <h3 className="font-bold text-orange-600 mb-2">Entertainment</h3>
              <p>Gaming</p>
              <p>NEXT</p>
            </div>

            {/* COL 3 */}
            <div className="bg-[#ebebeb] p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <h3 className="font-bold text-orange-600 mb-2">Console</h3>
              <p>Console</p>
              <p>Controllers</p>
              <p>Headset</p>
              <p>Games</p>

              <h3 className="font-bold text-orange-600 mb-2">
                Streaming Devices
              </h3>
              <p>TV Stick</p>
              <p>TV Box</p>

              <h3 className="font-bold text-orange-600 mb-2">
                Gaming Accessories
              </h3>
              <p>Gaming Chairs</p>

              <h3 className="font-bold text-orange-600 mb-2">Audio</h3>
              <p>Luxury Audio Brands</p>

              <h3 className="font-bold text-orange-600 mb-2">
                Headphones & Headsets
              </h3>
              <p>Wired</p>
              <p>Wireless</p>
              <p>True Wireless</p>

              <h3 className="font-bold text-orange-600 mb-2">Speakers</h3>
              <p>Bluetooth Speakers</p>

              <p>NEXT</p>
            </div>

            {/* COL 4 */}
            <div className="bg-white p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <h3 className="font-bold text-orange-600 mb-2">Music Player</h3>
              <p>Music Player</p>

              <h3 className="font-bold text-orange-600 mb-2">Speakers</h3>
              <p>Party Speakers</p>
              <p>Portable Speakers</p>
              <p>Smart Speakers</p>
              <p>Sound Bars</p>

              <h3 className="font-bold text-orange-600 mb-2">Audio Brands</h3>
              <p>Apple</p>
              <p>Amazon</p>
              <p>Anker Soundcore</p>
              <p>Bose</p>
              <p>Boat</p>
              <p>Conekt</p>
              <p>JBL</p>
              <p>LG</p>
              <p>Marshall</p>
              <p>Noise</p>
              <p>Redmi</p>

              <p>NEXT</p>
            </div>

            {/* COL 5 */}
            <div className="bg-[#ebebeb] p-4 rounded font-roboto text-[14px] font-normal leading-[28px] text-[#606060]">
              <h3 className="font-bold text-orange-600 mb-2">
                Audio Brands (More)
              </h3>
              <p>Realme</p>
              <p>Sony</p>
              <p>Skullcandy</p>
              <p>Samsung</p>
              <p>Ambrane</p>
              <p>HapiPola</p>
              <p>Zebronics</p>
              <p>Gionee</p>
              <p>Fingers</p>
              <p>HP</p>
              <p>Itel</p>
              <p>Swiss Military</p>
              <p>OnePlus</p>
              <p>Saregama</p>
              <p>Nothing</p>
              <p>Urban</p>
              <p>Tecno</p>
              <p>Yarr</p>

              <p>NEXT</p>
            </div>

            {/* COL 6 - IMAGE */}
            <div className="bg-gray-100 p-4 rounded flex items-center justify-center">
              <img
                src="https://img-prd-pim.poorvika.com/navigation/lenovo-legion.webp"
                className="rounded-lg"
                alt="Laptop"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
