import React from 'react';
import navImg from "../../assets/logo.png"
import dollarImg from "../../assets/dollar-1.png"

const Navbar = () => {
    return (
        <>
            <div>
                <div className="navbar max-w-3/4 mx-auto">
                    <div className="flex-1">
                        <img className="h-[60px] w-[60px]" src={navImg} alt="" />
                    </div>
                    <div className="flex items-center">

                        <span className="mr-1 shadow-sm p-1 px-8 rounded-xl font-bold"><span className="mr-1 font-semibold">6000000000</span>  Coin <img className="h-5 w-4 mb-1 align-center inline-flex items-center" src={dollarImg} alt="" /></span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;