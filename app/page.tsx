"use client";

import { useState } from 'react';
import { Search, Download, AlertTriangle, MessageCircle, Gamepad2, ShieldCheck, Monitor, LayoutGrid, List } from 'lucide-react';

// Complete Game Data
const games = [
  { name: "Age of Empires II Age of Kings", link: "https://mega.nz/file/D2wkzZ6C#MnuB0w-Stqmn5z2phRDY_mL_2-aZY2EIdOGrGYyvHn0" },
  { name: "Age of Empires II The Conquerors", link: "https://www.mediafire.com/file/7rtigihs7yjgpdf/Age_of_Empires_2_The_Conquerors.rar/file" },
  { name: "Age of Mythology", link: "https://www.mediafire.com/file/ynpo2uxjwprllj0/Age_of_Mythology.iso/file" },
  { name: "Assassin's Creed 1", link: "https://mega.nz/folder/zIsFiTSQ#2LWVacyjJ0s4zZr9JdQIzg" },
  { name: "Assassin's Creed 2", link: "https://mega.nz/folder/CIE2WKKR#dI5p81gpUkhnbOKm3K6odg" },
  { name: "Assassin's Creed 3", link: "https://mega.nz/folder/qI9Q3I5R#ciu7zs4G6NQHIaJ4Om82Bw" },
  { name: "Assassin's Creed Brotherhood", link: "https://mega.nz/folder/jZ8TQLIL#LKcYX2gVA3Wplf0FFGd2mw" },
  { name: "Assassin's Creed 4 Black Flag", link: "https://mega.nz/folder/7Rs2wAxZ#_gULRrnMblPOolafMYLN8Q" },
  { name: "Assassin's Creed Revelations", link: "https://mega.nz/folder/uVFUkb4b#e9iZ3WSw7PxHk20N-PyauA" },
  { name: "Assassin's Creed Rouge", link: "https://mega.nz/folder/fJty3bDR#jDXw5MyxhCxWJg6O_po3JA" },
  { name: "Battlefield 1942", link: "https://mega.nz/file/wvwAALpa#B8If4grfYgGCwoC0zkXD99-OAGFRsd6Mz7jSufp8Q2E" },
  { name: "Battlefield: Bad Company 2", link: "https://mega.nz/file/snxDDYxB#rrtmC3SBvuMIdRTUXEd79vzGBn0LJGpzoFWATtsHDJk" },
  { name: "Bad Boys: Miami Takedown", link: "https://drive.google.com/file/d/1GjOBIdmOILnoIpNsEm0YZTW762x7Q9yS/view?usp=sharing" },
  { name: "Bus Driver 2007 GOLD", link: "https://drive.google.com/file/d/1ScZmV7DzIKuXbejA4j7FPa2_RNDl38D_/view?usp=sharing" },
  { name: "Bus Driver 2007 Special Edition", link: "https://drive.google.com/file/d/1urDfxObqFc6xqsGMMekyi-0K41acYkbh/view?usp=sharing" },
  { name: "Commandos: Behind Enemy Lines", link: "https://drive.google.com/file/d/13LBAs9zqB9xuxox5elvYvlPtkR7KCqsq/view?usp=sharing" },
  { name: "Command & Conquer: Red Alert 2", link: "https://mega.nz/file/87pmBAAZ#2axWzUVuvs-SMhdg8M6Lwxjd91LSCcidL347Hi3Zyi4" },
  { name: "Command & Conquer: Generals + Zero Hour", link: "https://drive.google.com/file/d/1w9zZ19pmUey9NF7kPQZ-hLeTOI1-zYTn/view?usp=sharing" },
  { name: "Command & Conquer: Tiberian Sun (pre installed)", link: "https://drive.google.com/file/d/1VNj-lVct2cmzIhG2SlO15jLdXbaTEcB5/view?usp=sharing" },
  { name: "Command & Conquer: Tiberian Sun (Installer)", link: "https://drive.google.com/file/d/1xF2BzFljV1rH1TN5ptRlzo-qaoZRsGtn/view?usp=sharing" },
  { name: "Crysis 1", link: "https://www.mediafire.com/file/mchre95i2si5qgd/Crysis_1.rar/file" },
  { name: "Call of Duty 1", link: "https://www.mediafire.com/file/wstkmubp8ft61ui/Call_of_Duty_Deluxe_Edition.rar/file" },
  { name: "Call of Duty 2", link: "https://www.mediafire.com/file/9ib8f30xi4kj0lc/Call_of_duty_2.rar/file" },
  { name: "Conflict Global Terror", link: "https://www.mediafire.com/file/z58p5n8mrhxxvjm/Conflict-Global-Terror_Win_EN.zip/file" },
  { name: "Conflict Desert Storm", link: "https://www.mediafire.com/file/hm38n6lkrei526p/conflict_desert_storm.rar/file" },
  { name: "Conflict Desert Storm 2", link: "https://www.mediafire.com/file/0q8ufgirjo7hes1/Conflict_Desert_Storm_2.exe/file" },
  { name: "Cricket 07", link: "https://www.mediafire.com/file/fe9dsczt3hw5vix/EA_SPORTS_%2528TM%2529_Cricket_07_PC_Game_Full_Direct_Play.7z/file" },
  { name: "DX Ball", link: "https://www.mediafire.com/file/9bi0dkmjj1yb3oc/dx_ball.zip/file" },
  { name: "Downhill Domination", link: "https://mega.nz/file/WnhyRKJQ#h3EzN0j6EwxStSvhOBnu__7COHxoa9rNB6vPDTRGFZ0" },
  { name: "Delta Force 1", link: "https://www.mediafire.com/file/kge4p6eb5dbudbb/Delta_Force_1.rar/file" },
  { name: "Delta Force 2", link: "https://www.mediafire.com/file/rx2ek2hh3ucd9oz/Delta_Force_2.rar/file" },
  { name: "Delta Force - Xtreme", link: "https://www.mediafire.com/file/hlu18a4mwl8m1qi/Delta_Force_-_Xtreme.rar/file" },
  { name: "Delta Force - Xtreme 2", link: "https://www.mediafire.com/file/dtm5vxzu4u8xojk/Delta_Force_Xtreme_2.rar/file" },
  { name: "Delta Force - Black Hawk Down + Team Sabre", link: "https://www.mediafire.com/file/1kul2unqy196ims/Delta_Force_Black_Hawk_Down.rar/file" },
  { name: "Flash Games", link: "https://www.mediafire.com/file/3t9bnx2268v9oeh/Flash_Games_Collection_by_Cozy.rar/file" },
  { name: "Freedom Fighters", link: "https://www.mediafire.com/file/ggllh1ud62frcap/FreedomFighters.rar/file" },
  { name: "Far Cry 1", link: "https://www.mediafire.com/file/0r0vtw18l2k5fae/Far_Cry_1.rar/file" },
  { name: "Far Cry 2", link: "https://www.mediafire.com/file/c3zbl5urvqo119q/Far_Cry_2.rar/file" },
  { name: "FIFA 07", link: "https://mega.nz/file/erQUTBhY#ZfyGU5m_rGBTjCCA8trts2KutMlGDVDe3ymmONbaKNQ" },
  { name: "GTA Vice City", link: "https://www.mediafire.com/file/f1rpu79o2fc9wa3/GTA_Vice_City.exe/file" },
  { name: "GTA 2", link: "https://mega.nz/file/FIFWgRgZ#qsGBooomMHYmaR9VEbyu3wShih22S3PhfG5JeOa3BnI" },
  { name: "GTA 3", link: "https://mega.nz/file/8Z9DgQaL#Uumy2GY7VFBXQFsEFZC0Mzah0sBeq7aEZ9MRvQTsO94" },
  { name: "GTA San Andreas", link: "https://mega.nz/file/4VcXGYoL#EEJInpOyTYwe4aJOXNuyTZuiGfeAzwegAbVLEvzpPiY" },
  { name: "G-Force", link: "https://mega.nz/file/3jAC0BSB#R2f1LGz19WMDqNsRSi_4Zp90XsDvDWzBE-i0wZxszRE" },
  { name: "Halo 1 Combat Evolved", link: "https://www.mediafire.com/file/5dblbcftm5bev6c/Halo_1_Combat_Evolved.rar/file" },
  { name: "Halo 2", link: "https://mega.nz/file/UBElwbxB#CROkNxlt3nTGvi8Mom4l39smisKH8xdGha-PwKLI2Gw" },
  { name: "Hitman 2", link: "https://mega.nz/file/rm4S0SCY#C6ioeskdnDLXgga8Lm92qwx0lV3h17xxIcZVP0_NVC0" },
  { name: "Half Life 1", link: "https://mega.nz/file/WmIlDCbQ#cCGe-RtEhBxvC2zDJUvbbB-k05KKMBLlxVwG-ppTmX0" },
  { name: "IGI 1", link: "https://www.mediafire.com/file/4804jxgey3nemkv/IGI_1.rar/file" },
  { name: "IGI 2", link: "https://www.mediafire.com/file/cwkisb649qe8d6v/IGI_2.rar/file" },
  { name: "Insane", link: "https://www.mediafire.com/file/3bagnok7wphc326/Insane.exe/file" },
  { name: "Just Cause 1", link: "https://drive.google.com/file/d/196H-iwy3TvO5bf6U_eodh1B70ZQbkpWb/view?usp=sharing" },
  { name: "knight Rider 1", link: "https://www.mediafire.com/file/i6dk0j5qug99j1w/Knight-Rider-The-Game_Win_EN_Repack.zip/file" },
  { name: "knight Rider 2", link: "https://www.mediafire.com/file/0kzqielfo45oxqb/Knight-Rider-2-The-Game_Win_EN_Repack.zip/file" },
  { name: "Lost Planet: Extreme Condition", link: "https://mega.nz/file/PqxX1SJY#Tn8d9gVh-R7fXzigycqju8ZzZfsSYMbtBAuNNoSwXR8" },
  { name: "Lord of the Rings: The Battle for Middle-earth", link: "https://mega.nz/file/pjATWL7b#0lA8geJ-JjD_YdpZNwJT6EwvUssiK2EliGdVubSpb4Q" },
  { name: "Midnight Club 2", link: "https://www.mediafire.com/file/jfjp2kwuebuls1a/Midnight_Club_2.7z/file" },
  { name: "Max Payne 1", link: "https://www.mediafire.com/file/eguuqrguhcxijaj/Max_Payne_1.rar/file" },
  { name: "Medal of Honor: Airborne", link: "https://mega.nz/file/MIl0DaCJ#54I5UOVWyjqwGGbKAwKWqvtBE6soGBT9tb8aJJcyT-A" },
  { name: "Medal of Honor: Allied Assault", link: "https://mega.nz/file/86BwAb5T#HBxMjGuszmvf3ZaxTE9RoJFh4cc07JtI5rSMBcq43JE" },
  { name: "Medal of Honor: Pacific Assault", link: "https://mega.nz/file/VuBy1JIY#M9HYvfbKWwKsVBe7DZL6xwRNRlpG2Yg0bLV8VQzlQu4" },
  { name: "Motocross Madness", link: "https://mega.nz/file/yodUTBoB#u5LSNIDcYdQ2BhPmAifKzhFdZ5T3wjzpUwpL125zal0" },
  { name: "Motocross Madness 2", link: "https://mega.nz/file/z91jXLBC#pn69-V8p_Fi7lIVBoVBd8Ovewe3cbs4Nhmi1GyvZzjA" },
  { name: "NFS II SE", link: "https://www.mediafire.com/file/s496be3vfj6hez2/NFS_2_SE.rar/file" },
  { name: "NFS Hot Pursuit 2", link: "https://www.mediafire.com/file/jby93oo33vwyllm/Need_for_Speed_Hot_Pursuit_2_Win_Preinstalled_EN.zip/file" },
  { name: "NFS Underground", link: "https://www.mediafire.com/file/1nit61vcfiya2cs/Need_for_Speed_Underground.rar/file" },
  { name: "NFS Underground 2", link: "https://www.mediafire.com/file/fd60v0iddtt6yvk/Need_for_Speed_Underground_2_Win_Setup_EN.zip/file" },
  { name: "NFS Most Wanted", link: "https://www.mediafire.com/file/awseyi8cr4fu2jk/Need-for-Speed-Most-Wanted.zip/file" },
  { name: "NFS Carbon", link: "https://mega.nz/file/TsN2SAra#MVnUmyvZJFEKUEUOo5yUQ1jC5GyqF-sind45hnHIxzc" },
  { name: "Operation Flashpoint", link: "https://mega.nz/file/3uZjAKaA#WVCURbJfSBLW4VCHfvI8XKdzmsndVSywiB2v5HVnmeI" },
  { name: "Prince of Persia: Warrior Within", link: "https://mega.nz/file/FVdCFKII#w5UFFI5KcElEeOrCo_GzL1YHTvZp3xR0jkgamSma6oA" },
  { name: "Prince of Persia: The Forgotten Sands", link: "https://mega.nz/file/wB9mXTwY#jh3iq4QHSYGE9mDinDpgl_17v47ax-vzuQGCf6ZYLp8" },
  { name: "Prince of Persia: The Two Thrones", link: "https://mega.nz/file/wdFWlKDb#4vvpAL5fLoWVxVFBSwF7NRrYNsHCnuxdVhk2Iuz9ipE" },
  { name: "Prince of Persia: The Sands of Time", link: "https://mega.nz/file/pZkw3SyK#fNsSuwFy02hVaFBBq8DUqDMHMuTtQM4gV4tc5zXeDG4" },
  { name: "Road Rash", link: "https://www.mediafire.com/file/eaw210amah2zybx/Road_Rash_Setup.zip/file" },
  { name: "Recoil", link: "https://drive.google.com/file/d/1P0269Ws_8Kqajx8ry3J_GNKQ0WImwfGn/view?usp=sharing" },
  { name: "Robin Hood", link: "https://drive.google.com/file/d/1Ackaz40V6G_BVuJsT0OW6JvNKtsfwygy/view?usp=sharing" },
  { name: "SEGA Classic Collection", link: "https://www.mediafire.com/file/v0cilidrjlqpsah/SEGA.exe/file" },
  { name: "Street Racing Syndicate", link: "https://www.mediafire.com/file/rkbqqls1norgo7c/StreetRacingSyndicate.rar/file" },
  { name: "Stronghold Crusader HD", link: "https://www.mediafire.com/file/zgxwnoe2ywuyag7/Stronghold.Crusader.HD.Enhanced.Edition.iso/file" },
  { name: "Sonic Heroes", link: "https://www.mediafire.com/file/z9mrd80ruvsfzfz/Sonic_Heroes_Setup.zip/file" },
  { name: "Sonic Adventure DX", link: "https://mega.nz/file/TrwCVITI#PmJv0Jkw5cz4i2HIjwKBE1v6yD7s7Kx3NzgruHMri0Y" },
  { name: "Spider-Man 2000", link: "https://mega.nz/file/7m4wAYJT#cL6o6dsFyvDZrIxeH_nWbR-shbTw13NXVY5w9KBj1-o" },
  { name: "TV Games (NES)", link: "https://mega.nz/file/QrIWwSYa#oWb7k_z9nM9Ck5c8dlQeZl-fwoHewhcTnFn6mT7Q4vA" },
  { name: "Tarzan", link: "https://mega.nz/file/pIkyBKxI#MM65zWOeugmtu3h3X-XXWAsd3ITuQfChA-Aj5boC3kI" },
  { name: "Tom and Jerry", link: "https://mega.nz/file/lE8wDBrZ#QZlSq9EalhIYveg21pHy_YVBwNKSHKkH2TUXAYmST5w" },
  { name: "TMNT 2007", link: "https://www.mediafire.com/file/wbi6lb3e78zd50k/TMNT_2007.iso/file" },
  { name: "The House of the Dead 1", link: "https://mega.nz/file/60MUlJpL#iscxFLFBzXfAaFNA_WizeZ-Ytd_oQeajiguunYVC7EY" },
  { name: "The House of the Dead 2", link: "https://mega.nz/file/u0EgXJYL#54M55i1u8vCBJMCjJ5rfg4moQbchAKQ6EOaQP9jZmi4" },
  { name: "The House of the Dead 3", link: "https://mega.nz/file/3l8lnQCT#nD3VwxEfM-JfX7MdHtMHYQHzXXyu8LNGi2IJF3beXAk" },
  { name: "Virtua Cop 1", link: "https://www.mediafire.com/file/x6j3ajqp29x70fa/Virtua_Cop.rar/file" },
  { name: "Virtua Cop 2", link: "https://www.mediafire.com/file/5ou06n34ah55379/Virtua_Cop_2.rar/file" },
  { name: "WWF RAW 2002", link: "https://drive.google.com/file/d/16rLxCtOc_4nOCEHhdIdYiQ9FmJwgJUfA/view?usp=sharing" },
  { name: "X-Men Legends II", link: "https://drive.google.com/file/d/1MYu-8K-d4VOnZX1Ka6lVQ7PNRDdWxiis/view?usp=sharing" },
  { name: "Zoo Tycoon 2: Ultimate Collection", link: "https://mega.nz/file/FVckxTQS#XQnIkQyOtwxRKioA-cHdRi6llp5P8p7K0eFrThtQc8Y" }
];

// Utility function to generate a consistent, unique gradient for each game
const getGradientForGame = (name: string) => {
  const gradients = [
    "from-blue-500 to-indigo-600",
    "from-emerald-400 to-teal-600",
    "from-rose-400 to-red-600",
    "from-amber-400 to-orange-600",
    "from-fuchsia-500 to-purple-600",
    "from-cyan-400 to-blue-500",
    "from-violet-500 to-fuchsia-500",
    "from-slate-400 to-zinc-600",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const index = Math.abs(hash) % gradients.length;
  return gradients[index];
};

export default function ElegantGameLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredGames = games.filter(game => 
    game.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-200 font-sans selection:bg-white/20">
      
      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-white/10 bg-black/50 py-16 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-800/20 via-[#0a0a0a] to-[#0a0a0a] -z-10"></div>
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-6 z-10 relative">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-500 pb-2">
            Old PC Games Library
          </h1>
          
          <div className="flex flex-wrap justify-center gap-3 text-sm md:text-sm text-neutral-400 font-medium">
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
              <Monitor size={16} className="text-blue-400" /> Windows 11 Support
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
              <ShieldCheck size={16} className="text-emerald-400" /> 100% Virus FREE
            </span>
          </div>

          <a href="https://wa.me/94704560804" target="_blank" rel="noreferrer" className="mt-4 flex items-center gap-2 text-sm text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2.5 rounded-full transition duration-300 backdrop-blur-sm">
            <MessageCircle size={18} /> Request Games or Report Issues: <strong></strong>
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Utilities & Search Container */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 justify-between items-center">
          
          {/* Utilities */}
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            <a href="https://www.dll-files.com/" target="_blank" rel="noreferrer" 
               className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 px-5 py-3 rounded-xl text-sm font-semibold transition duration-300">
               <AlertTriangle size={18} /> Missing DLL File
            </a>
            <a href="https://www.youtube.com/watch?v=64OzkUZQZMI" target="_blank" rel="noreferrer"
               className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 px-5 py-3 rounded-xl text-sm font-semibold transition duration-300">
               <AlertTriangle size={18} /> Fix 0xc00007b
            </a>
          </div>

          {/* Search Bar & View Toggle */}
          <div className="flex w-full md:w-auto gap-3 items-center">
            <div className="relative flex-1 md:w-80 group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500 group-focus-within:text-white transition-colors">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                className="block w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl leading-5 text-white placeholder-neutral-500 focus:outline-none focus:bg-white/10 focus:border-white/30 focus:ring-1 focus:ring-white/30 transition duration-300 backdrop-blur-md shadow-inner"
                placeholder="Search library..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-white/5 border border-white/10 p-1 rounded-xl h-[50px]">
              <button 
                onClick={() => setViewMode("grid")} 
                className={`p-2 rounded-lg transition-all duration-300 ${viewMode === "grid" ? "bg-white/20 text-white shadow-sm" : "text-neutral-400 hover:text-white hover:bg-white/10"}`}
                title="Grid View"
              >
                <LayoutGrid size={20} />
              </button>
              <button 
                onClick={() => setViewMode("list")} 
                className={`p-2 rounded-lg transition-all duration-300 ${viewMode === "list" ? "bg-white/20 text-white shadow-sm" : "text-neutral-400 hover:text-white hover:bg-white/10"}`}
                title="List View"
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Game Content Area */}
        <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-3"}>
          {filteredGames.length > 0 ? (
            filteredGames.map((game, index) => (
              viewMode === "grid" ? (
                // --- GRID VIEW CARD ---
                <div key={index} className="group relative flex flex-col bg-neutral-900/50 rounded-2xl border border-white/10 overflow-hidden hover:border-white/30 hover:-translate-y-1 transition duration-500 hover:shadow-2xl hover:shadow-white/5 backdrop-blur-sm">
                  <div className={`h-40 w-full bg-gradient-to-br ${getGradientForGame(game.name)} opacity-80 group-hover:opacity-100 transition duration-500 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
                    <Gamepad2 size={48} className="text-white/30 group-hover:text-white/50 group-hover:scale-110 transition duration-500 z-10" strokeWidth={1} />
                  </div>
                  <div className="p-6 flex flex-col flex-grow justify-between bg-gradient-to-b from-transparent to-[#0a0a0a]">
                    <h3 className="text-lg font-bold text-neutral-100 group-hover:text-white leading-tight mb-6 line-clamp-2">
                      {game.name}
                    </h3>
                    <a href={game.link} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white text-white hover:text-black py-3 rounded-xl text-sm font-bold transition duration-300">
                      <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" /> Download
                    </a>
                  </div>
                </div>
              ) : (
                // --- LIST VIEW ROW ---
                <div key={index} className="flex items-center justify-between p-3 sm:p-4 bg-neutral-900/50 rounded-xl border border-white/10 hover:border-white/30 transition duration-300 hover:shadow-lg hover:bg-neutral-800/50 backdrop-blur-sm group">
                  <div className="flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${getGradientForGame(game.name)} flex items-center justify-center shrink-0 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
                      <Gamepad2 size={20} className="text-white/50 group-hover:text-white/70 transition duration-300 z-10" />
                    </div>
                    <h3 className="font-bold text-neutral-200 group-hover:text-white text-sm sm:text-base transition duration-300">{game.name}</h3>
                  </div>
                  <a href={game.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white text-white hover:text-black py-2 px-4 rounded-lg text-sm font-bold transition duration-300 shrink-0 ml-4">
                    <Download size={16} /> <span className="hidden sm:inline">Download</span>
                  </a>
                </div>
              )
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center text-center py-20 text-neutral-500 border border-dashed border-white/10 rounded-3xl">
              <Search size={48} className="mb-4 opacity-50" />
              <p className="text-xl">No games found matching <span className="text-white">"{searchQuery}"</span></p>
              <p className="mt-2 text-sm">Try checking your spelling or request the game!</p>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}