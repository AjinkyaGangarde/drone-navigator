import { useState, useEffect } from 'react';
import DroneContainer from './DroneContainer';

const MainContainer = () => {
    const [xInput, setXInput] = useState('');
    const [yInput, setYInput] = useState('');
    const [coordinates, setCoordinates] = useState([]);
    const [currentPosition, setCurrentPosition] = useState({ x: 0, y: 0 });
    const [isDroneRunning, setIsDroneRunning] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    //Add new coordinate in coordinate list
    const addCoordinate = () => {
        const x = parseInt(xInput);
        const y = parseInt(yInput);
        
        //Non Number check and number range check
        if (!isNaN(x) && !isNaN(y) && x >= 0 && x <= 1000 && y >= 0 && y <= 1000) {
            setCoordinates([...coordinates, { x, y }]);
            setXInput('');
            setYInput('');
        }else{
            alert("Please enter valid coordinates.");
        }
    };

    //Fn to start the simulation
    //check if coordinate list is not empty and set the current index to 0
    const startSimulation = () => {
        if (coordinates.length > 0) {
            setIsDroneRunning(true);
            setCurrentIndex(0);
        }
    };

    useEffect(() => {
        if (isDroneRunning && currentIndex < coordinates.length) {
            const timer = setTimeout(() => {
                setCurrentPosition(coordinates[currentIndex]);
                setCurrentIndex(currentIndex + 1);
            }, 2000);
            return () => clearTimeout(timer);
        } else if (isDroneRunning && currentIndex >= coordinates.length) {
            setIsDroneRunning(false);
            setCurrentIndex(0);
        }
    }, [isDroneRunning, currentIndex, coordinates]);

    return (
        <div className="main-container">
            <div className="playground-section">
                <div className="playground">
                    <DroneContainer position={currentPosition} />
                </div>
                <button 
                    className="start-button" 
                    onClick={startSimulation}
                    disabled={coordinates.length === 0}
                >
                    Start
                </button>
            </div>
            
            <div className="input-section">
                <div className="input-group">
                    <label>X axis</label>
                    <input 
                        type="number" 
                        value={xInput}
                        onChange={(e) => setXInput(e.target.value)}
                        min="0"
                        max="1000"
                    />
                </div>
                
                <div className="input-group">
                    <label>Y axis</label>
                    <input 
                        type="number" 
                        value={yInput}
                        onChange={(e) => setYInput(e.target.value)}
                        min="0"
                        max="1000"
                    />
                </div>
                
                <button className="add-button" onClick={addCoordinate}>
                    Add
                </button>
                
                <div className="coordinates-display">
                    {coordinates.map((coord, index) => (
                        <div key={index} className="coordinate-item">
                            {coord.x}, {coord.y}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default MainContainer;