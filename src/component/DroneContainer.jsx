import React from 'react';

const DroneContainer = ({ position }) => { 
    return (
        <div className="drone-container">
            <div className="coordinate-label">1000</div>  
            <div 
                className="drone" 
                style={{
                    left: `${position.x / 1000 * 100}%`,
                    bottom: `${position.y / 1000 * 100}%`
                }}
            >
                <div>Drone</div>
                <div>X : {position.x}</div>
                <div>Y: {position.y}</div>
            </div>
            <div 
                style={{
                    position: 'absolute',
                    bottom: '-25px',
                    left: '5px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    
                    pointerEvents: 'auto'
                }}
            >
                0
            </div>
            <div 
                style={{
                    position: 'absolute',
                    bottom: '-25px',
                    right: '5px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    pointerEvents: 'auto'
                }}
            >
                1000
            </div>
        </div>
    );
}

export default DroneContainer;