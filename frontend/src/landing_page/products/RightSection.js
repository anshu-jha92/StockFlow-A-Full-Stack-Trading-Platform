import React from 'react';


function RightSection({imageURL, productName, productDescription, learnMore}) {
    return ( 
 <div className='container mt-5'>
        <div className='row'>
            <div className='col-6 p-5 mt-5'>
                <h1 className='text-muted'>{productName}</h1>
                <p className='text-muted mt-5'>{productDescription}</p>
                <div>
                    <a href={learnMore} style={{textDecoration:"none"}}>Learn More  →</a>
                </div>
            </div>
            <div className='col-6'>
                <img src={imageURL} alt=''/>
            </div>
        </div>
       </div>
     );
}

export default RightSection;