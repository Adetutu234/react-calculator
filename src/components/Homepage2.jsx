import React, { useState } from 'react';
import Button from './Button';

const Homepage = () => {
  const [display, setDisplay] = useState('');
    const [theme, setTheme] = useState(1); // 1, 2, or 3

  const handleThemeChange = () => {
    setTheme((prev) => (prev === 3 ? 1 : prev + 1)); // cycles between themes
  }

  // Handle clicks from any button
  const handleClick = (value) => {
    if (value === 'reset') {
      setDisplay('');
    } else if (value === 'del') {
      setDisplay(display.slice(0, -1));
    } else if (value === '=') {
      try {
        // replace x with * for multiplication
        const result = eval(display.replace(/x/g, '*'));
        setDisplay(result.toString());
      } catch (error) {
        setDisplay('Error');
      }
    } else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    '7', '8', '9', 'del',
    '4', '5', '6', '+',
    '1', '2', '3', '-',
    '.', '0', '/', 'x'
  ];

  return (
    // <div className="bg-slate-600 text-white min-h-screen flex justify-center items-center px-4 py-10">
    //   <div className="w-full max-w-md">
      <div className={`min-h-screen flex justify-center items-center px-4 sm:px-6 md:px-12 lg:px-24 py-10 transition-colors duration-500
        ${theme === 1 ? 'bg-slate-600 text-white'
        : theme === 2 ? 'bg-gray-200 text-gray-800'
        : 'bg-purple-950 text-yellow-100'}`}
      >
      <div className="w-full max-w-md">

        {/* Header / Toggle */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 p-3">
          <p className="font-bold text-xl">calc</p>
          <div className="flex gap-3 items-center ">
            <p className="uppercase text-xs">theme</p>

            {/* toggle */}
            <div>
              <div className="flex text-xs justify-around">
                <p>1</p>
                <p>2</p>
                <p>3</p>
              </div>
              <div
                onClick={handleThemeChange}
                className={`h-5 w-12 rounded-lg flex items-center p-1 cursor-pointer transition-all duration-300
                  ${theme === 1 ? 'bg-slate-300 justify-start'
                    : theme === 2 ? 'bg-gray-500 justify-center'
                    : 'bg-yellow-700 justify-end'}`}
              >
                <div className="h-3 w-3 bg-orange-700 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Display */}
        <div className="bg-blue-950 rounded-lg mb-5 mt-2">
          <p className="text-3xl sm:text-4xl md:text-5xl text-right p-5 font-bold rounded-lg break-words">
            {display || '0'}
          </p>
        </div>

        {/* Buttons Grid */}
        <div className="bg-blue-950 rounded-lg p-4 grid grid-cols-4 gap-3 text-center">
          {buttons.map((btn, i) => (
            <Button
              key={i}
              text={btn}
              onClick={() => handleClick(btn)}
              className={`p-2 px-4 w-full rounded-lg font-bold text-2xl 
                ${btn === 'del' ? 'bg-cyan-300 text-slate-600 uppercase text-xl' : 'bg-white text-slate-600'}`}
            />
          ))}

          <Button
            text="reset"
            onClick={() => handleClick('reset')}
            className="bg-cyan-300 text-slate-600 p-2 px-4 w-full text-center rounded-lg font-bold text-xl uppercase col-span-2"
          />

          <Button
            text="="
            onClick={() => handleClick('=')}
            className="text-white bg-orange-600 p-2 px-4 w-full text-center rounded-lg font-bold text-2xl col-span-2"
          />
        </div>

        </div>
        </div>
  );
};

export default Homepage;













// import React, { useState } from 'react';
// import Button from './Button';

// const Homepage = () => {
//   const [theme, setTheme] = useState(1); // 1, 2, or 3

//   const handleThemeChange = () => {
//     setTheme((prev) => (prev === 3 ? 1 : prev + 1)); // cycles between themes
//   }
//   return (
//     <div className={`min-h-screen flex justify-center items-center px-4 sm:px-6 md:px-12 lg:px-24 py-10 transition-colors duration-500
//       ${theme === 1 ? 'bg-slate-600 text-white'
//         : theme === 2 ? 'bg-gray-200 text-gray-800'
//         : 'bg-blue-950 text-yellow-100'}`}
//     >
//       <div className="w-full max-w-md">

//         {/* Header / Toggle */}
//         <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 p-3">
//           <p className="font-bold text-xl">calc</p>

//           <div className="flex gap-3 items-center ">
//             <p className="uppercase text-xs">theme</p>
//             <div>
//               <div className="flex text-xs justify-around">
//                 <p>1</p>
//                 <p>2</p>
//                 <p>3</p>
//               </div>
//               <div
//                 onClick={handleThemeChange}
//                 className={`h-5 w-12 rounded-lg flex items-center p-1 cursor-pointer transition-all duration-300
//                   ${theme === 1 ? 'bg-slate-300 justify-start'
//                     : theme === 2 ? 'bg-gray-500 justify-center'
//                     : 'bg-yellow-700 justify-end'}`}
//               >
//                 <div className="h-3 w-3 bg-orange-700 rounded-full"></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Display */}
//         <div
//           className={`rounded-lg mb-5 mt-2 transition-colors duration-500
//             ${theme === 1 ? 'bg-blue-950' : theme === 2 ? 'bg-gray-300' : 'bg-blue-900'}`}
//         >
//           <p className="text-3xl sm:text-4xl md:text-5xl text-right p-5 font-bold rounded-lg break-words">
//             300,000
//           </p>
//         </div>

//         {/* Buttons Grid */}
//         <div
//           className={`rounded-lg p-4 grid grid-cols-4 gap-3 text-center transition-colors duration-500
//             ${theme === 1 ? 'bg-blue-950' : theme === 2 ? 'bg-gray-300' : 'bg-blue-900'}`}
//         >
//           {[
//             '7', '8', '9', 'del',
//             '4', '5', '6', '+',
//             '1', '2', '3', '-',
//             '.', '0', '/', 'x'
//           ].map((text, i) => (
//             <Button
//               key={i}
//               text={text}
//               className={`p-2 px-4 w-full rounded-lg font-bold text-2xl transition-all duration-300
//                 ${text === 'del'
//                   ? theme === 1
//                     ? 'bg-cyan-300 text-slate-600 uppercase text-xl'
//                     : theme === 2
//                       ? 'bg-gray-400 text-black uppercase text-xl'
//                       : 'bg-yellow-600 text-black uppercase text-xl'
//                   : theme === 1
//                     ? 'bg-white text-slate-600'
//                     : theme === 2
//                       ? 'bg-gray-400 text-black'
//                       : 'bg-yellow-500 text-black'}`}
//             />
//           ))}

//           <Button
//             text="reset"
//             className={`p-2 px-4 w-full text-center rounded-lg font-bold text-xl uppercase col-span-2 transition-all duration-300
//               ${theme === 1
//                 ? 'bg-cyan-300 text-slate-600'
//                 : theme === 2
//                   ? 'bg-gray-500 text-white'
//                   : 'bg-yellow-600 text-black'}`}
//           />

//           <Button
//             text="="
//             className={`text-white p-2 px-4 w-full text-center rounded-lg font-bold text-2xl col-span-2 transition-all duration-300
//               ${theme === 1
//                 ? 'bg-orange-600'
//                 : theme === 2
//                   ? 'bg-blue-600'
//                   : 'bg-yellow-500 text-black'}`}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Homepage;
