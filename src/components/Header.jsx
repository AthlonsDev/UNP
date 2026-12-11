import React from "react";
import { useState, useEffect } from "react";
import logoImg from "../UNP_Media/UNP-Plus-Logo.png";

export default function Header(){

    const [showInfo, setShowInfo] = useState(false);


    useEffect(() => {
      console.log("info state changed:", showInfo);
    }, [showInfo]);

    return (
    <header className="text-center mb-12">
      <img src={logoImg} alt="UNP+ Logo" className="mx-auto mb-4 w-32 h-auto" />
      <h1 className="text-4xl md:text-5xl font-extrabold text-white">
        Urban Nature Plans+ Tools Platform
      </h1>
      <p className="mt-4 text-lg text-gray-100">
        An interactive portal to explore the 100+ tools, programmes, and guidance documents found from a UNP+ project review, designed to support cities in developing Urban Nature Plans (UNPs)
      </p>
      <button
        className="suggestion-btn"
        onClick={() => {setShowInfo(!showInfo);}}
        >
        Info
      </button>
      {showInfo && (
        <div className="mt-4 text-left text-gray-100 bg-gray-800 p-4 rounded-lg shadow-md">
          <p className="mb-2">
            This portal is designed to help cities explore the resources identified in the UNP+ project review. It provides a comprehensive overview of the tools, programmes, and guidance documents that can support cities in developing their Urban Nature Plans (UNPs).
          </p>
          <p className="mb-2">
            The information presented here is intended to be a starting point for cities looking to develop their own Urban Nature Plans, and should be used in conjunction with local context and expert advice.
          </p>
        </div>
      )}
    </header>
    )
}