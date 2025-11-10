import React, { useState } from 'react'
import Button from './Button'

const Homepage = () => {
    const [theme, setTheme]=useState(1)
    const handleTheme = () => {
        setTheme((prev)=> (prev === 3 ? 1 : prev + 1))}
    const  [display,setDisplay]= useState('')
    
    const handleDisplay = (value) => {
        if (value === 'reset'){
            setDisplay('');
        }else if (value === 'del'){
            setDisplay(display.slice(0,-1));
        }else if (value === '='){
            try{
                // replacing x with * for multiplication
                const result = eval(display .replace(/x/g, '*'));
                setDisplay(result.toString())
            }catch (error){
                setDisplay('Err')
            }
        }else{
            setDisplay(display + value)
        }
    }
    const buttons = [
        '7', '8', '9', 'del',
        '4', '5', '6', '+',
        '1', '2', '3', '-',
        '.', '0', '/', 'x',
    ]
  return (
    <div className={`min-h-screen flex justify-center items-center transition-colors duration-500
        ${theme === 1 ? 'bg-slate-600 text-white'
            :theme === 2 ? 'bg-gray-200 text-black'
            : 'bg-purple-950 text-yellow-300'}`} >
       
    <div className='flex flex-col justify-between p-3 max-w-md w-full  '>
        {/* header */}
        <div className='flex gap-3 items-center justify-between'>
            <p className='font-bold text-xl'>calc</p>
        <div className='flex flex-row items-center gap-3'>
            <p className='uppercase text-xs'>theme</p>

        {/* toggle */}
            <div>
                        <div className='flex text-xs justify-around '>
                            <p>1</p>
                            <p>2</p>
                            <p>3</p>
                        </div>
                        <div className={`h-5 w-12 rounded-lg flex items-center p-1 cursor-pointer transition-all duration-300
                        ${theme === 1 ? 'bg-slate-300 justify-start'
                            :theme === 2 ? 'bg-gray-800/15 justify-center'
                            : 'bg-blue-950 justify-end'}`} onClick={handleTheme}>
                        <div className={`h-3 w-3 rounded-full
                            ${theme === 1? 'bg-orange-700'
                            :theme === 2? 'bg-orange-400'
                            :'bg-cyan-200'
                            }`}></div>
                        </div>
            </div>
        </div>
        </div>

        {/* display */}
        <div className={`rounded-lg mb-5 mt-2 w-full max-w-md
        ${theme === 1? 'bg-blue-950'
        :theme === 2? 'bg-white'
        : 'bg-purple-800'
         }`  
        }>
            <p className='text-4xl text-right p-5 font-bold rounded-lg'>{display || '0'}</p>
        </div>

        {/* buttons grid */}
        <div className={`rounded-md p-4 grid grid-cols-4 gap-4 text-center
            ${theme === 1? 'bg-blue-950/70'
            :theme === 2? 'bg-amber-950/12'
            :'bg-purple-900'}`}>
        {/* buttons */}
            {buttons.map((button, i)=>(
                // <Button
                // key={i}
                // text={button}
                // onClick={()=> handleDisplay(button)}
                // className={`p-2 px-4 w-full rounded-lg font-bold text-2xl '
                //     ${button === 'del' ? 'bg-cyan-300 text-slate-600 uppercase text-xl' : 'bg-white text-slate-600'}
                //     ${theme === 1? 'border-b-slate-500 border-b-3 hover:bg-blue-300 hover:text-white'
                //     :theme === 2? 'border-b-slate-500 border-b-3 '
                //     :'border-b-purple-500 border-b-3 bg-purple-700 hover:bg-purple-500'
                //     }`}/>
                // <Button
                // key={i}
                // text={button}
                // onClick={()=> handleDisplay(button)}
                // className={`p-2 px-4 w-full rounded-lg font-bold text-2xl uppercase 
                //     ${theme === 1? 'bg-gray-300 hover:bg-white text-slate-800':
                //     theme === 2? 'bg-gray-300 hover:bg-white text-black'
                //     :'bg-purple-700'}
                //     ${button === 'del' ? 'bg-cyan-300 text-slate-600 hover:bg-blue-300': 'bg-amber-300'}`}/>
                <Button
                key={i}
                text={button}
                onClick={()=> handleDisplay(button)}
                className={`p-2 px-4 w-full rounded-lg font-bold text-2xl uppercase
                    ${button === 'del'
                      ? 'bg-cyan-300 text-slate-600 hover:bg-blue-300'
                      : 'bg-gray-200 text-slate-600  hover:bg-white hover:text-slate-800'}`}/>
                    ))}
                <Button 
                text='reset'
                onClick={()=>handleDisplay('reset')}
                className={`p-2 px-4 w-full rounded-lg font-bold text-md uppercase col-span-2
                ${theme === 1? 'bg-cyan-300 text-slate-600 hover:bg-blue-300 hover:text-white'
                :theme === 2? 'text-slate-600 bg-cyan-300 hover:bg-cyan-500 hover:text-white'
                :'text-white bg-purple-700 hover:bg-purple-500'}`}
                />
                <Button
                text="="
                onClick={()=>handleDisplay('=')}
                className={`p-2 px-4 w-full text-center rounded-lg font-bold text-md col-span-2
                ${theme === 1? 'text-white bg-orange-600 hover:bg-orange-500'
                :theme === 2? 'text-white bg-orange-500 hover:bg-orange-400'
                :'text-white bg-purple-700 hover:bg-cyan-300'}`}
                />
        </div> 

    </div>
    </div>
  )
}

export default Homepage





































{/* <div className='bg-blue-950 rounded-lg p-3 grid grid-cols-4 gap-3 space-y-3 text-center'>
    <Button text={'7'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'8'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'9'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'del'} className={'bg-cyan-300 text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-xl uppercase'} />
    <Button text={'4'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'5'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'6'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'+'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'1'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'2'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'3'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'-'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'.'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'0'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'/'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'x'} className={'bg-white text-slate-600 p-1 px-4 w-full rounded-lg font-bold text-2xl'} />
    <Button text={'reset'} className={'bg-cyan-300 text-slate-600 p-1 px-4 w-full text-center rounded-lg font-bold text-xl uppercase col-span-2 '} />
    <Button text={'='} className={'text-white bg-orange-600 p-1 px-4 w-full text-center rounded-lg font-bold text-2xl col-span-2 '} />
</div> */}