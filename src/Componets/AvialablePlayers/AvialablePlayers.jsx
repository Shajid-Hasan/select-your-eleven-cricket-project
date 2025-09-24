import React, { use } from 'react';

import userImg from "../../assets/user-1.png"
import flagImg from "../../assets/report-1.png"
const AvialablePlayers = ({ playersPromise }) => {

    const playerData = use(playersPromise)
    console.log(playerData)

    return (
        <div className='max-w-3/4 mx-auto grid grid-cols-1 md:grid-cols-3 gap-5'>

        {
            playerData.map(player => <div className="card bg-base-100 shadow-sm p-4">
                <figure>
                    <img className='w-full h-[300px] object-cover'
                        src={player["player-image"]}
                        alt="Shoes" />
                </figure>
                <div className="mt-4">
                    <div className='flex gap-2'>
                        <img className='' src={userImg} alt="" />
                        <h2 className="card-title ml-2">{player["player-name"]}</h2>
                    </div>
                    <div className='flex justify-between mt-4 border-b-1 border-gray-400 pb-2'>
                        <div className='flex items-center gap-2'>
                            <img className='w-[20px] h-[20px] ml-1 ' src={flagImg} alt="" />
                            <span className='text-gray-500'>{player["player-country"]}</span>
                        </div>

                        <button className='btn'>{player["player-role"]}</button>
                    </div>
                    <div className='flex justify-between font-bold'>
                        <span>Rating</span>
                        <span>{player["rating"]}</span>
                    </div>
                    <div>
                        <div className='flex justify-between my-2'>
                            <span className='font-bold'>{player["batting-style"]}</span>
                            <span className='text-gray-400'>{player["bowling-style"]}</span>
                        </div>
                        <div>
                            

                        </div>
                    </div>



                    <div className="card-actions  mt-4 flex justify-between items-center">
                        <p className='font-bold'>Price : {player["price"]}</p>
                        <button className="btn bg-white border-gray-300 text-black">Choose Player</button>
                    </div>
                </div>
            </div>)
        }
        </div>
    );
};

export default AvialablePlayers;