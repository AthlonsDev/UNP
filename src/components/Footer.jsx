import React from 'react';
import { useState, useEffect } from 'react';
import euImg from '../UNP_Media/EU.png';
import partnersImg from '../UNP_Media/Partners.png';


export default function Footer() {


    return (
        <footer className="">
            <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4 mb-4">
                        <img src={euImg} alt="European Union flag" className="mx-auto mb-4 w-32 h-auto" />
            <img src={partnersImg} alt="Partners" className="mx-auto mb-4 w-32 h-auto" />
            </div>
            <p className="text-gray-400 text-sm">
                UNPplus is funded by the European Union (Grant Agreement No. 101135386). Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Research Executive Agency (REA). Neither the European Union nor REA can be held responsible for them.
            </p>
        </footer>
    )
}