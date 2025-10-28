import React, { useEffect, useRef, useState } from 'react'
import Canvas from './Canvas'
import data from './data'
import LocomotiveScroll from 'locomotive-scroll';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';


const App = () => {
  const [showCanvas, setShowCanvas] = useState(false)
  const headingref = useRef(null)
  const growingSpan = useRef(null)

  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll();

  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      setShowCanvas((prevShowCanvas) => {
        if (!prevShowCanvas) {
          gsap.set(growingSpan.current, {
            top: e.clientY,
            left: e.clientX,
          })
          gsap.to(growingSpan.current, {
            scale: 1000,
            duration: 1,
            ease: "power2.inOut"
          })
        } else {
          
          gsap.to(growingSpan.current, {
            scale: 0,
            duration: 0.8,
            ease: "power2.inOut"
          })
        }

        return !prevShowCanvas;
      });
    };

    const headingElement = headingref.current;
    headingElement.addEventListener("click", handleClick);

    // Clean up event listener on unmount
    return () => headingElement.removeEventListener("click", handleClick);
  }, []);
  return (
    <>
      <span ref={growingSpan} className='growing block rounded-full fixed top-[-20%] left-[-20%] w-5 h-5'></span>
      <div className="font-['Helvetica_Now_Display'] w-full h-fit relative ">

        {showCanvas && data[0].map((canvasdets, index) => (
          <Canvas details={canvasdets} />
        ))}
        <div className="w-full relative  h-fit">
          <div>
            {(() => {
              const navLinks = [
                { name: 'Home', href: '#' },
                { name: 'About', href: '#' },
                { name: 'Projects', href: '#' },
                { name: 'Contact', href: '#' }
              ];
              return (
                <nav className="font-['Helvetica_Now_Display'] flex items-center justify-between gap-8 px-8 py-4 sticky top-0 z-50">
                  <span className="text-medium font-regular">Thirtysixstudio</span>
                  <ul className="flex gap-6 ml-8">
                    {navLinks.map(link => (
                      <li key={link.name}>
                        <a href={link.href} className="hover:text-red-500 transition">{link.name}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              );
            })()}
          </div>
          <div className="textcontainer w-full px-[20%] mt-20 mb-20">
            <div className='w-[50%]'>
              <h3 className='text-4xl leading-[1.2] font-bold '>At Thirtysixstudio, we build digital assets and immersive experiences for purposeful brands.</h3>
              <p className='text-md font-large w-[80%] mt-10 '>We're a boutique production studio focused on design, animation, and technology, constantly rethinking what digital craft can do for present-day ads and campaigns.</p>
              <p className='text-md font-large mt-10 '>Scroll</p>
            </div>
          </div>
          <div className="w-full">
            <h1 ref={headingref} className='text-[16.5rem] cursor-pointer leading-none font-normal tracking-tight'>Thirtysixstudio</h1>
          </div>
        </div>
      </div>
      <div className="font-['Helvetica_Now_Display'] w-full h-fit relative ">
        {showCanvas && data[1].map((canvasdets, index) => (
          <Canvas details={canvasdets} />
        ))}
        <div className="w-full h-fit  mt-60 mb-60 px-10">
          <div className="w-full flex justify-between items-start">
            <div className="right-content pl-80 w-[50%]">
              <h5 className='uppercase text-xl'>01 - WHAT WE DO</h5>
            </div>
            <div className="left-content w-[50%] pr-80">
              <h6 className='font-regular text-4xl mb-50 font-light'>We aim to elevate digital production in the advertising space, bringing your ideas to life.</h6>
              <p className='mb-10 text-md font-light'>As a contemporary studio, we use cutting-edge design practices and the latest technologies to deliver current digital work.</p>
              <p className='mb-10 text-md font-light'>Our commitment to innovation and simplicity, paired with our agile approach, ensures your journey with us is smooth and enjoyable from start to finish.</p>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default App